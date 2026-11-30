import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export interface OpcionesEscenaRosa {
  /** Se llama cada vez que los pétalos forman el corazón */
  alFormarCorazon?: () => void;
}

/** Un pétalo de la rosa: se abre girando sobre su bisagra */
interface PetaloRosa {
  bisagra: THREE.Object3D;
  desde: number;
  hasta: number;
  retraso: number;
  fase: number;
}

/** Un pétalo de los que caen */
interface PetaloCae {
  pos: THREE.Vector3;
  vel: number;
  fase: number;
  rx: number;
  ry: number;
  rz: number;
  vrx: number;
  vry: number;
  vrz: number;
  escala: number;
  /** Lugar que ocupa cuando se forma el corazón */
  objetivo: THREE.Vector3;
}

const PI = Math.PI;
const limitar = (v: number, a = 0, b = 1) => Math.min(Math.max(v, a), b);
const salida = (t: number) => 1 - Math.pow(1 - limitar(t), 3);
const azar = (a: number, b: number) => a + Math.random() * (b - a);
const vueltaCercana = (a: number) => Math.round(a / (PI * 2)) * PI * 2;

/** Cuánto dura el corazón formado (segundos) */
const DURACION_CORAZON = 5.5;

/**
 * Cuánto sube la rosa en el celular en vertical. Si la ves muy abajo, súbelo (ej. 3);
 * si queda muy arriba, bájalo (ej. 1.5). 0 = sin cambio.
 */
const SUBIR_EN_VERTICAL = 5.6;

/** Fuerza del resplandor de la rosa en el celular (en la PC es 0.6). Más alto = más brillo. */
const BRILLO_MOVIL = 0.9;

/**
 * Crea una superficie curva a partir de una función.
 * s va de -1 a 1 (a lo ancho) y v de 0 a 1 (a lo largo).
 */
function superficie(
  segU: number,
  segV: number,
  colorA: string,
  colorB: string,
  punto: (s: number, v: number) => { x: number; y: number; z: number; mezcla: number }
): THREE.BufferGeometry {
  const posiciones: number[] = [];
  const colores: number[] = [];
  const indices: number[] = [];
  const a = new THREE.Color(colorA);
  const b = new THREE.Color(colorB);
  const c = new THREE.Color();

  for (let j = 0; j <= segV; j++) {
    const v = j / segV;
    for (let i = 0; i <= segU; i++) {
      const p = punto((i / segU) * 2 - 1, v);
      posiciones.push(p.x, p.y, p.z);
      c.copy(a).lerp(b, limitar(p.mezcla));
      colores.push(c.r, c.g, c.b);
    }
  }
  for (let j = 0; j < segV; j++) {
    for (let i = 0; i < segU; i++) {
      const v0 = j * (segU + 1) + i;
      const v1 = v0 + 1;
      const v2 = v0 + segU + 1;
      const v3 = v2 + 1;
      indices.push(v0, v2, v1, v1, v2, v3);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(posiciones, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(colores, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Pétalo: angosto en la base, punta ancha y redondeada, ahuecado hacia el centro */
function geometriaPetalo(o: {
  ancho: number;
  largo: number;
  copa: number;
  rizo: number;
  ondas?: number;
  segU?: number;
  segV?: number;
  base: string;
  borde: string;
}): THREE.BufferGeometry {
  const { ancho, largo, copa, rizo, ondas = 0, segU = 10, segV = 14 } = o;
  return superficie(segU, segV, o.base, o.borde, (s, v) => {
    const perfil = Math.max(0.04, Math.sqrt(Math.max(0, 1 - ((v - 0.62) / 0.62) ** 2)));
    return {
      x: s * perfil * ancho * 0.5,
      y: v * largo * (1 - 0.22 * s * s * v),
      z: -copa * s * s * perfil * ancho * 0.5 + rizo * Math.pow(v, 2.5) * largo + ondas * Math.sin(s * 7 + v * 5) * v,
      mezcla: Math.pow(v, 0.8) * 0.85 + Math.abs(s) * 0.15
    };
  });
}

/** Hoja: puntiaguda, doblada por la nervadura central */
function geometriaHoja(largo: number, ancho: number, curva: number): THREE.BufferGeometry {
  return superficie(8, 12, "#0f3319", "#3aa65d", (s, v) => {
    const perfil = Math.max(0.02, Math.pow(Math.sin(PI * v), 0.85) * (1 - 0.3 * v));
    return {
      x: s * perfil * ancho * 0.5,
      y: v * largo,
      z: Math.abs(s) * perfil * ancho * 0.22 + curva * v * v * largo,
      mezcla: 0.25 + 0.55 * Math.pow(1 - Math.abs(s), 3) + 0.2 * v
    };
  });
}

/** Libera la memoria de la GPU de todo lo que cuelga de un objeto */
function liberar(raiz: THREE.Object3D): void {
  raiz.traverse(obj => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
      obj.geometry.dispose();
      const materiales = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of materiales) {
        (m as THREE.MeshStandardMaterial).map?.dispose();
        m.dispose();
      }
    }
  });
}

const SOMBREADOR_VERTICES = /* glsl */ `
uniform float uTiempo;
uniform float uTamano;
attribute float aEscala;
attribute float aFase;
attribute vec3 aColor;
varying vec3 vColor;
varying float vBrillo;
void main() {
  vec3 p = position;
  p.y += sin(uTiempo * 0.35 + aFase) * 0.35;
  p.x += cos(uTiempo * 0.25 + aFase * 1.3) * 0.25;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vBrillo = 0.55 + 0.45 * sin(uTiempo * 1.8 + aFase * 3.0);
  gl_PointSize = uTamano * aEscala * vBrillo / -mv.z;
  gl_Position = projectionMatrix * mv;
  vColor = aColor;
}`;

const SOMBREADOR_FRAGMENTOS = /* glsl */ `
varying vec3 vColor;
varying float vBrillo;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.0, d);
  gl_FragColor = vec4(vColor * (0.6 + vBrillo), a * a);
}`;

/**
 * Escena 3D de la portada: una rosa roja que florece, pétalos que caen, luces que brillan
 * y un corazón de pétalos al tocar la pantalla. Se adapta a móvil y a escritorio.
 */
export class EscenaRosa {
  private readonly movil = window.matchMedia("(max-width: 768px), (pointer: coarse)").matches;
  private readonly calma = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /** Sin efecto de brillo (bloom) en celulares, para que vaya fluido */
  private readonly sencillo: boolean;
  /** Calidad adaptable: mide la fluidez y, si va lenta, baja la resolución */
  private muestras = 0;
  private sumaDt = 0;
  private calidadBajada = false;
  private cuadroPar = false;

  private caja!: HTMLElement;
  private renderer!: THREE.WebGLRenderer;
  private pmrem!: THREE.PMREMGenerator;
  private composer: EffectComposer | null = null;
  private bloom: UnrealBloomPass | null = null;
  private observador?: ResizeObserver;
  private cuadro = 0;

  private readonly escena = new THREE.Scene();
  private readonly camara = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
  private readonly rosaRaiz = new THREE.Group();
  private readonly rosaGiro = new THREE.Group();
  private readonly petalos: PetaloRosa[] = [];
  private caen!: THREE.InstancedMesh;
  private readonly datosCaen: PetaloCae[] = [];
  private brillos!: THREE.Points;
  private matBrillos!: THREE.ShaderMaterial;
  private readonly ayudante = new THREE.Object3D();

  private tiempo = 0;
  private ultimo = performance.now();
  private distancia = 7;
  /** Cuánto se sube la escena en pantallas verticales (celular) */
  private elevar = 0;
  private anchoCaida = 4;
  private giro = 0;
  private velGiro = 0;
  private arrastrando = false;
  private x0 = 0;
  private xInicio = 0;
  private yInicio = 0;
  private tInicio = 0;
  private readonly parallax = { x: 0, y: 0 };
  private corazonDesde = -100;
  private corazonAuto = false;
  private pidioPermiso = false;

  constructor(private readonly opciones: OpcionesEscenaRosa = {}) {
    // El resplandor (bloom) ahora también va en el celular; solo se apaga en equipos muy débiles
    this.sencillo = (navigator.hardwareConcurrency ?? 4) < 4;
  }

  /** Crea el lienzo dentro del contenedor y empieza la animación */
  montar(contenedor: HTMLElement): void {
    this.caja = contenedor;
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    // Menos píxeles = mucho más fluido (en el celular la diferencia casi no se nota)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.movil ? 1 : 1.5));
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = this.movil ? 1.3 : 1.15;
    this.renderer.domElement.className = "block size-full touch-pan-y";
    contenedor.appendChild(this.renderer.domElement);

    this.crearAmbiente();
    this.crearRosa();
    this.ajustar();
    this.camara.position.set(0, 1.1, this.distancia + 6); // entrada: la cámara se acerca sola
    this.crearPetalosQueCaen();
    this.crearBrillos();
    this.crearPostproceso();
    this.eventos();

    this.observador = new ResizeObserver(() => this.ajustar());
    this.observador.observe(contenedor);
    this.animar();
  }

  /** Los pétalos que caen se juntan y forman un corazón que late */
  formarCorazon(): void {
    this.corazonDesde = this.tiempo;
    this.opciones.alFormarCorazon?.();
  }

  /** Detiene todo y libera la memoria (al salir de la página) */
  destruir(): void {
    cancelAnimationFrame(this.cuadro);
    this.observador?.disconnect();
    const lienzo = this.renderer.domElement;
    lienzo.removeEventListener("pointerdown", this.alPresionar);
    lienzo.removeEventListener("pointermove", this.alArrastrar);
    lienzo.removeEventListener("pointerup", this.alSoltar);
    lienzo.removeEventListener("pointercancel", this.alCancelar);
    window.removeEventListener("pointermove", this.alMoverRaton);
    window.removeEventListener("deviceorientation", this.alGirarTelefono);

    liberar(this.escena);
    const fondo = this.escena.background;
    if (fondo instanceof THREE.Texture) fondo.dispose();
    this.escena.environment?.dispose();
    this.pmrem.dispose();
    this.bloom?.dispose();
    this.composer?.dispose();
    this.renderer.dispose();
    lienzo.remove();
  }

  // ---------- Construcción ----------

  private crearAmbiente(): void {
    // Fondo: rojo sangre al centro, casi negro en los bordes y un brillo verde abajo
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    let degradado = g.createRadialGradient(256, 220, 10, 256, 256, 380);
    degradado.addColorStop(0, "#5a0008");
    degradado.addColorStop(0.5, "#220003");
    degradado.addColorStop(1, "#060001");
    g.fillStyle = degradado;
    g.fillRect(0, 0, 512, 512);
    degradado = g.createRadialGradient(430, 470, 0, 430, 470, 300);
    degradado.addColorStop(0, "rgba(31,77,43,0.55)");
    degradado.addColorStop(1, "rgba(31,77,43,0)");
    g.fillStyle = degradado;
    g.fillRect(0, 0, 512, 512);
    const fondo = new THREE.CanvasTexture(c);
    fondo.colorSpace = THREE.SRGBColorSpace;
    this.escena.background = fondo;
    this.escena.fog = new THREE.FogExp2(0x160002, 0.045);

    // Reflejos suaves para que los pétalos se vean aterciopelados
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    const sala = new RoomEnvironment();
    this.escena.environment = this.pmrem.fromScene(sala, 0.04).texture;
    this.escena.environmentIntensity = 0.35;
    liberar(sala);

    this.escena.add(new THREE.HemisphereLight(0xffd6d6, 0x1f4d2b, 0.7));
    const clave = new THREE.DirectionalLight(0xfff1e0, 2.4);
    clave.position.set(3, 5, 4);
    const contra = new THREE.PointLight(0xff2244, 30, 14, 2);
    contra.position.set(-2.2, 1.8, -2.8);
    const relleno = new THREE.PointLight(0x3aa65d, 10, 12, 2);
    relleno.position.set(2.6, -1.8, 2.4);
    this.escena.add(clave, contra, relleno);
  }

  private crearRosa(): void {
    // Terciopelo (sheen) solo en computadora; en el celular un material más liviano
    const matPetalo = this.movil
      ? new THREE.MeshStandardMaterial({
          vertexColors: true,
          side: THREE.DoubleSide,
          roughness: 0.4,
          // luz propia: mantiene la rosa brillante aunque el resplandor se apague por lentitud
          emissive: new THREE.Color("#ff1a35"),
          emissiveIntensity: 0.3
        })
      : new THREE.MeshPhysicalMaterial({
          vertexColors: true,
          side: THREE.DoubleSide,
          roughness: 0.5,
          sheen: 1,
          sheenRoughness: 0.35,
          sheenColor: new THREE.Color("#ff3355")
        });
    const matVerde = new THREE.MeshStandardMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.55
    });
    const matTallo = new THREE.MeshStandardMaterial({ color: "#1f4d2b", roughness: 0.6 });

    // Capas de pétalos: del centro (cerrados) hacia afuera (abiertos)
    const capas = 7;
    for (let k = 0; k < capas; k++) {
      const f = k / (capas - 1);
      const geo = geometriaPetalo({
        ancho: 0.45 + f * 0.75,
        largo: 0.55 + f * 0.65,
        copa: 0.9 - f * 0.5,
        rizo: f * f * 0.35,
        ondas: 0.015 + f * 0.02,
        base: "#1a0000",
        borde: f < 0.3 ? "#6a000c" : "#a3081c"
      });
      const cantidad = 3 + k;
      const abierto = 0.08 + f * 1.15;
      const cerrado = 0.02 + f * 0.2;
      for (let i = 0; i < cantidad; i++) {
        const azimut = new THREE.Group();
        azimut.rotation.y = k * 2.39996 + (i / cantidad) * PI * 2; // ángulo dorado entre capas
        const bisagra = new THREE.Group();
        bisagra.position.set(0, -f * 0.12, 0.03 + f * 0.16);
        const malla = new THREE.Mesh(geo, matPetalo);
        malla.rotation.z = azar(-0.08, 0.08);
        bisagra.add(malla);
        azimut.add(bisagra);
        this.rosaGiro.add(azimut);

        const petalo: PetaloRosa = {
          bisagra,
          desde: cerrado,
          hasta: abierto * azar(0.92, 1.08),
          retraso: 0.3 + (1 - f) * 1.4 + azar(0, 0.2), // primero se abren los de afuera
          fase: azar(0, PI * 2)
        };
        bisagra.rotation.x = this.calma ? petalo.hasta : petalo.desde;
        this.petalos.push(petalo);
      }
    }

    // Base y sépalos
    const base = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), matTallo);
    base.scale.y = 0.8;
    base.position.y = -0.1;
    this.rosaGiro.add(base);
    const geoSepalo = geometriaHoja(0.55, 0.16, -0.2);
    for (let i = 0; i < 5; i++) {
      const azimut = new THREE.Group();
      azimut.rotation.y = (i / 5) * PI * 2 + 0.3;
      const sepalo = new THREE.Mesh(geoSepalo, matVerde);
      sepalo.position.set(0, -0.12, 0.08);
      sepalo.rotation.x = 2.1;
      azimut.add(sepalo);
      this.rosaGiro.add(azimut);
    }

    // Tallo con dos hojas
    const curva = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -0.05, 0),
      new THREE.Vector3(0.05, -0.8, 0.02),
      new THREE.Vector3(-0.06, -1.8, -0.03),
      new THREE.Vector3(0.04, -3.2, 0)
    ]);
    this.rosaGiro.add(new THREE.Mesh(new THREE.TubeGeometry(curva, 64, 0.045, 8), matTallo));
    const geoHoja = geometriaHoja(0.9, 0.42, 0.25);
    for (const { u, angulo } of [
      { u: 0.32, angulo: 0.4 },
      { u: 0.55, angulo: PI + 0.4 }
    ]) {
      const grupo = new THREE.Group();
      grupo.position.copy(curva.getPointAt(u));
      grupo.rotation.y = angulo;
      const hoja = new THREE.Mesh(geoHoja, matVerde);
      hoja.rotation.x = 1.05;
      grupo.add(hoja);
      this.rosaGiro.add(grupo);
    }

    this.rosaRaiz.rotation.x = 0.32; // inclinada hacia la cámara para ver el interior
    this.rosaRaiz.add(this.rosaGiro);
    this.escena.add(this.rosaRaiz);
  }

  private crearPetalosQueCaen(): void {
    const total = this.movil ? 30 : 60;
    const geo = geometriaPetalo({
      ancho: 0.24,
      largo: 0.28,
      copa: 0.7,
      rizo: 0.15,
      segU: 5,
      segV: 6,
      base: "#5a0010",
      borde: "#c0142e"
    });
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      side: THREE.DoubleSide,
      roughness: 0.45
    });
    this.caen = new THREE.InstancedMesh(geo, mat, total);
    this.caen.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.caen.frustumCulled = false;

    for (let i = 0; i < total; i++) {
      // Curva del corazón
      const t = (i / total) * PI * 2;
      const hx = 16 * Math.sin(t) ** 3;
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      this.datosCaen.push({
        pos: new THREE.Vector3(azar(-this.anchoCaida, this.anchoCaida), azar(-4, 6), azar(-4, 2.5)),
        vel: azar(0.25, 0.6) * (this.calma ? 0.4 : 1),
        fase: azar(0, PI * 2),
        rx: azar(0, PI * 2),
        ry: azar(0, PI * 2),
        rz: azar(0, PI * 2),
        vrx: azar(-1.2, 1.2),
        vry: azar(-1.2, 1.2),
        vrz: azar(-0.8, 0.8),
        escala: azar(0.7, 1.3),
        objetivo: new THREE.Vector3(hx * 0.075, hy * 0.075 + 0.5, 1.9 + azar(-0.15, 0.15))
      });
    }
    this.escena.add(this.caen);
  }

  private crearBrillos(): void {
    const total = this.movil ? 160 : 400;
    const posiciones = new Float32Array(total * 3);
    const colores = new Float32Array(total * 3);
    const escalas = new Float32Array(total);
    const fases = new Float32Array(total);
    const blanco = new THREE.Color("#fff4e8");
    const rosa = new THREE.Color("#ff6b81");
    const verde = new THREE.Color("#6fe39a");

    for (let i = 0; i < total; i++) {
      const r = azar(2.5, 11);
      const th = azar(0, PI * 2);
      const ph = Math.acos(azar(-1, 1));
      posiciones[i * 3] = r * Math.sin(ph) * Math.cos(th);
      posiciones[i * 3 + 1] = r * Math.cos(ph) * 0.7;
      posiciones[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th) - 2;
      const k = Math.random();
      const color = k < 0.6 ? blanco : k < 0.85 ? rosa : verde;
      colores[i * 3] = color.r;
      colores[i * 3 + 1] = color.g;
      colores[i * 3 + 2] = color.b;
      escalas[i] = azar(0.4, 1.6);
      fases[i] = azar(0, PI * 2);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(posiciones, 3));
    geo.setAttribute("aColor", new THREE.BufferAttribute(colores, 3));
    geo.setAttribute("aEscala", new THREE.BufferAttribute(escalas, 1));
    geo.setAttribute("aFase", new THREE.BufferAttribute(fases, 1));

    this.matBrillos = new THREE.ShaderMaterial({
      uniforms: {
        uTiempo: { value: 0 },
        uTamano: { value: 110 * this.renderer.getPixelRatio() }
      },
      vertexShader: SOMBREADOR_VERTICES,
      fragmentShader: SOMBREADOR_FRAGMENTOS,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });
    this.brillos = new THREE.Points(geo, this.matBrillos);
    this.escena.add(this.brillos);
  }

  private crearPostproceso(): void {
    if (this.sencillo) return;
    const destino = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: this.movil ? 0 : 2 });
    this.composer = new EffectComposer(this.renderer, destino);
    this.composer.addPass(new RenderPass(this.escena, this.camara));
    this.bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), 0.6, 0.55, 0.18);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.ajustar();
  }

  // ---------- Interacción ----------

  private eventos(): void {
    const lienzo = this.renderer.domElement;
    lienzo.addEventListener("pointerdown", this.alPresionar);
    lienzo.addEventListener("pointermove", this.alArrastrar);
    lienzo.addEventListener("pointerup", this.alSoltar);
    lienzo.addEventListener("pointercancel", this.alCancelar);
    window.addEventListener("pointermove", this.alMoverRaton);
    window.addEventListener("deviceorientation", this.alGirarTelefono);
  }

  private readonly alPresionar = (e: PointerEvent) => {
    this.arrastrando = true;
    this.x0 = this.xInicio = e.clientX;
    this.yInicio = e.clientY;
    this.tInicio = performance.now();
    this.velGiro = 0;
  };

  /** Arrastrar de lado gira la rosa */
  private readonly alArrastrar = (e: PointerEvent) => {
    if (!this.arrastrando) return;
    const dx = e.clientX - this.x0;
    this.x0 = e.clientX;
    this.giro += dx * 0.008;
    this.velGiro = dx * 0.008;
  };

  /** Un toque corto forma el corazón */
  private readonly alSoltar = (e: PointerEvent) => {
    if (!this.arrastrando) return;
    this.arrastrando = false;
    this.pedirPermisoGiroscopio();
    const movimiento = Math.hypot(e.clientX - this.xInicio, e.clientY - this.yInicio);
    if (movimiento < 10 && performance.now() - this.tInicio < 400) this.formarCorazon();
  };

  private readonly alCancelar = () => {
    this.arrastrando = false;
  };

  private readonly alMoverRaton = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    this.parallax.x = e.clientX / innerWidth - 0.5;
    this.parallax.y = e.clientY / innerHeight - 0.5;
  };

  /** En el celular, inclinar el teléfono mueve la cámara */
  private readonly alGirarTelefono = (e: DeviceOrientationEvent) => {
    if (e.gamma === null || e.beta === null) return;
    this.parallax.x = limitar(e.gamma / 40, -1, 1) * 0.5;
    this.parallax.y = limitar((e.beta - 50) / 40, -1, 1) * 0.5;
  };

  /** iPhone pide permiso para usar el giroscopio; debe pedirse tras un toque */
  private pedirPermisoGiroscopio(): void {
    if (this.pidioPermiso || typeof DeviceOrientationEvent === "undefined") return;
    this.pidioPermiso = true;
    const evento = DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof evento.requestPermission === "function") evento.requestPermission().catch(() => undefined);
  }

  // ---------- Tamaño y animación ----------

  private ajustar(): void {
    const w = this.caja.clientWidth;
    const h = this.caja.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(this.renderer.getPixelRatio());
    this.composer?.setSize(w, h);
    this.camara.aspect = w / h;
    this.camara.updateProjectionMatrix();

    // Aleja la cámara lo necesario para que la rosa quepa en pantallas angostas (celular en vertical)
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camara.fov / 2));
    this.distancia = Math.max(2.1 / tan, 1.6 / (tan * this.camara.aspect)) + 1;
    this.anchoCaida = Math.max(2.5, tan * this.camara.aspect * this.distancia * 1.1);
    // En pantallas verticales sube la rosa: cuanto más angosta la pantalla, más sube
    this.elevar = this.camara.aspect < 1 ? (1 - this.camara.aspect) * SUBIR_EN_VERTICAL : 0;
    if (this.matBrillos) this.matBrillos.uniforms.uTamano.value = 110 * this.renderer.getPixelRatio();
  }

  private actualizarPetalos(dt: number, t: number): void {
    const enCorazon = t - this.corazonDesde < DURACION_CORAZON;
    const latido = 1 + (this.calma ? 0 : 0.07 * Math.max(0, Math.sin(t * 7)));
    const f = 1 - Math.exp(-dt * 2.8);

    for (let i = 0; i < this.datosCaen.length; i++) {
      const p = this.datosCaen[i];
      if (enCorazon) {
        const ox = p.objetivo.x * latido;
        const oy = (p.objetivo.y - 0.5) * latido + 0.5;
        p.pos.x += (ox - p.pos.x) * f;
        p.pos.y += (oy - p.pos.y) * f;
        p.pos.z += (p.objetivo.z - p.pos.z) * f;
        p.rx += (vueltaCercana(p.rx) - p.rx) * f;
        p.ry += (vueltaCercana(p.ry) - p.ry) * f;
        p.rz += dt * 0.6;
      } else {
        p.pos.y -= p.vel * dt;
        p.pos.x += Math.sin(t * 0.8 + p.fase) * 0.25 * dt;
        p.pos.z += Math.cos(t * 0.6 + p.fase) * 0.12 * dt;
        p.rx += p.vrx * dt;
        p.ry += p.vry * dt;
        p.rz += p.vrz * dt;
        if (p.pos.y < -4.5) p.pos.set(azar(-this.anchoCaida, this.anchoCaida), azar(5, 7), azar(-4, 2.5));
      }
      this.ayudante.position.copy(p.pos);
      this.ayudante.rotation.set(p.rx, p.ry, p.rz);
      this.ayudante.scale.setScalar(p.escala * (enCorazon ? 1.15 : 1));
      this.ayudante.updateMatrix();
      this.caen.setMatrixAt(i, this.ayudante.matrix);
    }
    this.caen.instanceMatrix.needsUpdate = true;
  }

  private readonly animar = (): void => {
    this.cuadro = requestAnimationFrame(this.animar);
    const ahora = performance.now();
    const dt = Math.min((ahora - this.ultimo) / 1000, 0.05);
    this.ultimo = ahora;
    this.tiempo += dt;
    const t = this.tiempo;
    this.vigilarFluidez(dt, t);

    // 1. La rosa florece
    for (const p of this.petalos) {
      const k = this.calma ? 1 : salida((t - p.retraso) / 2.8);
      p.bisagra.rotation.x = p.desde + (p.hasta - p.desde) * k + Math.sin(t * 0.9 + p.fase) * 0.012 * k;
    }
    // Sorpresa: la primera vez el corazón aparece solo
    if (!this.corazonAuto && t > 5) {
      this.corazonAuto = true;
      this.formarCorazon();
    }

    // 2. Giro con inercia
    if (!this.arrastrando) {
      this.giro += this.velGiro + (this.calma ? 0.04 : 0.14) * dt;
      this.velGiro *= 0.94;
    }
    this.rosaGiro.rotation.y = this.giro;
    this.rosaRaiz.rotation.z = Math.sin(t * 0.6) * 0.035;

    // 3. Al bajar a la lista de días, la rosa sube y se aleja
    const avance = limitar(window.scrollY / Math.max(window.innerHeight, 1));
    this.rosaRaiz.position.y = 0.15 + avance * 1.8;

    // 4. Cámara con parallax
    const cam = this.camara;
    cam.position.x += (this.parallax.x * 1.4 - cam.position.x) * 0.05;
    cam.position.y += (1.1 - this.parallax.y - this.elevar - cam.position.y) * 0.05;
    cam.position.z += (this.distancia + avance * 2 - cam.position.z) * 0.04;
    cam.lookAt(0, avance * 0.8 - this.elevar, 0);

    this.actualizarPetalos(dt, t);
    this.matBrillos.uniforms.uTiempo.value = t;
    this.brillos.rotation.y = t * 0.02;

    if (this.bloom) {
      // En el celular la pantalla es más pequeña y el brillo se nota menos: se sube un poco
      const base = this.movil ? BRILLO_MOVIL : 0.6;
      const objetivo = t - this.corazonDesde < DURACION_CORAZON ? base + 0.5 : base;
      this.bloom.strength += (objetivo - this.bloom.strength) * 0.05;
    }

    // Con la lista de días encima, basta con dibujar la mitad de los cuadros
    this.cuadroPar = !this.cuadroPar;
    if (avance > 0.95 && this.cuadroPar) return;

    if (this.composer) this.composer.render(dt);
    else this.renderer.render(this.escena, cam);
  };

  /** Si en promedio va a menos de 28 cuadros por segundo, baja la resolución y apaga el brillo */
  private vigilarFluidez(dt: number, t: number): void {
    if (this.calidadBajada || t < 2) return;
    this.sumaDt += dt;
    this.muestras++;
    if (this.muestras < 90) return;
    // 28 y no 40: muchos celulares en ahorro de batería van fijos a 30 cuadros por segundo
    const lento = this.sumaDt / this.muestras > 1 / 28;
    this.muestras = 0;
    this.sumaDt = 0;
    if (!lento) return;

    this.calidadBajada = true;
    this.renderer.setPixelRatio(Math.max(0.75, this.renderer.getPixelRatio() * 0.75));
    this.bloom?.dispose();
    this.composer?.dispose();
    this.bloom = null;
    this.composer = null;
    this.ajustar();
  }
}
