import * as THREE from "three";
import { soportaWebGL } from "./webgl";

export interface OpcionesAnilloThree {
  fotos?: string[];
  /** Emojis para las tarjetas sin foto */
  relleno?: string[];
  /** Emojis que flotan como partículas */
  efecto?: string[];
  /** Radianes por segundo */
  velocidad?: number;
}

const ANCHO = 1.1;
const ALTO = 1.45;

/** Carrusel de fotos en 3D real (Three.js): gira solo, se arrastra y tiene partículas flotando. */
export class AnilloThree {
  /** true si el navegador puede usar WebGL */
  static soportado(): boolean {
    return soportaWebGL();
  }

  private readonly fotos: string[];
  private readonly relleno: string[];
  private readonly efecto: string[];
  private readonly velocidad: number;

  private caja!: HTMLElement;
  private renderer!: THREE.WebGLRenderer;
  private observador?: ResizeObserver;
  private cuadro = 0;
  private readonly escena = new THREE.Scene();
  private readonly camara = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  private readonly anillo = new THREE.Group();
  private particulas!: THREE.Points;
  private readonly velocidadesParticulas: number[] = [];

  private radio = 2;
  private distancia = 6;
  private angulo = 0;
  private inercia = 0;
  private arrastrando = false;
  private x0 = 0;
  private readonly raton = { x: 0, y: 0 };
  private readonly reloj = new THREE.Clock();

  constructor({ fotos = [], relleno = ["🌹", "🌿"], efecto = ["🌹", "🌿"], velocidad = 0.3 }: OpcionesAnilloThree = {}) {
    this.fotos = fotos;
    this.relleno = relleno;
    this.efecto = efecto;
    this.velocidad = velocidad;
  }

  /** Crea el lienzo dentro del contenedor y empieza la animación */
  montar(contenedor: HTMLElement): void {
    this.caja = contenedor;
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);
    this.renderer.domElement.className = "block size-full cursor-grab touch-pan-y active:cursor-grabbing";
    this.caja.appendChild(this.renderer.domElement);

    this.escena.add(this.anillo);
    this.crearAnillo();
    this.crearParticulas();
    this.eventos();

    this.observador = new ResizeObserver(() => this.ajustar());
    this.observador.observe(this.caja);
    this.animar();
  }

  /** Detiene la animación y libera memoria de la GPU (al salir de la página) */
  destruir(): void {
    cancelAnimationFrame(this.cuadro);
    this.observador?.disconnect();
    window.removeEventListener("pointermove", this.alMoverRaton);
    this.escena.traverse(obj => {
      if (obj instanceof THREE.Mesh || obj instanceof THREE.Points) {
        obj.geometry.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          (m as THREE.MeshBasicMaterial).map?.dispose();
          m.dispose();
        }
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // ---------- Construcción ----------

  private lista(): string[] {
    let lista = this.fotos.length ? [...this.fotos] : Array<string>(6).fill("");
    while (lista.length < 6) lista = lista.concat(this.fotos.length ? this.fotos : [""]);
    return lista;
  }

  private crearAnillo(): void {
    const lista = this.lista();
    const n = lista.length;
    this.radio = ANCHO / 2 / Math.tan(Math.PI / n) + 0.35;

    const geoMarco = new THREE.PlaneGeometry(ANCHO + 0.1, ALTO + 0.1);
    const geoFoto = new THREE.PlaneGeometry(ANCHO, ALTO);
    const matMarco = new THREE.MeshBasicMaterial({ color: 0xfaf6f0, side: THREE.DoubleSide });

    lista.forEach((foto, i) => {
      const tarjeta = new THREE.Group();
      const imagen = new THREE.Mesh(
        geoFoto,
        new THREE.MeshBasicMaterial({
          map: this.textura(foto, this.relleno[i % this.relleno.length] ?? "🌹"),
          side: THREE.DoubleSide,
          toneMapped: false
        })
      );
      imagen.position.z = 0.005;
      tarjeta.add(new THREE.Mesh(geoMarco, matMarco), imagen);

      const a = (i / n) * Math.PI * 2;
      tarjeta.position.set(Math.sin(a) * this.radio, 0, Math.cos(a) * this.radio);
      tarjeta.rotation.y = a;
      this.anillo.add(tarjeta);
    });
  }

  /** Foto real (recortada para llenar la tarjeta) o tarjeta con emoji si no hay foto */
  private textura(foto: string, emoji: string): THREE.Texture {
    if (!foto) return this.texturaEmoji(emoji);
    const t = new THREE.TextureLoader().load(foto, tex => {
      const img = tex.image as HTMLImageElement;
      const proporcion = img.width / img.height;
      const objetivo = ANCHO / ALTO;
      if (proporcion > objetivo) {
        tex.repeat.x = objetivo / proporcion;
        tex.offset.x = (1 - tex.repeat.x) / 2;
      } else {
        tex.repeat.y = proporcion / objetivo;
        tex.offset.y = (1 - tex.repeat.y) / 2;
      }
    });
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private texturaEmoji(emoji: string): THREE.Texture {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = Math.round((256 * ALTO) / ANCHO);
    const g = c.getContext("2d")!;
    const fondo = g.createLinearGradient(0, 0, c.width, c.height);
    fondo.addColorStop(0, "#8a0303");
    fondo.addColorStop(1, "#1f4d2b");
    g.fillStyle = fondo;
    g.fillRect(0, 0, c.width, c.height);
    g.font = "130px serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(emoji, c.width / 2, c.height / 2);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  private crearParticulas(): void {
    const total = 70;
    const posiciones = new Float32Array(total * 3);
    for (let i = 0; i < total; i++) {
      posiciones[i * 3] = (Math.random() - 0.5) * 9;
      posiciones[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      posiciones[i * 3 + 2] = (Math.random() - 0.5) * 6;
      this.velocidadesParticulas.push(0.15 + Math.random() * 0.35);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(posiciones, 3));

    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    g.font = "46px serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(this.efecto[0] ?? "🌹", 32, 34);
    const mapa = new THREE.CanvasTexture(c);
    mapa.colorSpace = THREE.SRGBColorSpace;

    this.particulas = new THREE.Points(
      geo,
      new THREE.PointsMaterial({ size: 0.35, map: mapa, transparent: true, depthWrite: false })
    );
    this.escena.add(this.particulas);
  }

  // ---------- Interacción ----------

  private readonly alMoverRaton = (e: PointerEvent) => {
    this.raton.x = e.clientX / innerWidth - 0.5;
    this.raton.y = e.clientY / innerHeight - 0.5;
  };

  private eventos(): void {
    const lienzo = this.renderer.domElement;
    lienzo.addEventListener("pointerdown", e => {
      this.arrastrando = true;
      this.x0 = e.clientX;
      this.inercia = 0;
      lienzo.setPointerCapture(e.pointerId);
    });
    lienzo.addEventListener("pointermove", e => {
      if (!this.arrastrando) return;
      const dx = e.clientX - this.x0;
      this.x0 = e.clientX;
      this.angulo += dx * 0.01;
      this.inercia = dx * 0.01;
    });
    const soltar = () => (this.arrastrando = false);
    lienzo.addEventListener("pointerup", soltar);
    lienzo.addEventListener("pointercancel", soltar);
    // Parallax suave de la cámara con el mouse
    window.addEventListener("pointermove", this.alMoverRaton);
  }

  // ---------- Tamaño y animación ----------

  private ajustar(): void {
    const w = this.caja.clientWidth;
    const h = this.caja.clientHeight;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camara.aspect = w / h;
    this.camara.updateProjectionMatrix();

    // Aleja la cámara lo necesario para que el anillo quepa en pantallas angostas (responsive)
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camara.fov / 2));
    const porAncho = (this.radio + ANCHO * 0.6) / (tan * this.camara.aspect);
    const porAlto = (ALTO * 0.75) / tan;
    this.distancia = Math.max(porAncho, porAlto) + this.radio * 0.6;
  }

  private readonly animar = (): void => {
    this.cuadro = requestAnimationFrame(this.animar);
    const dt = Math.min(this.reloj.getDelta(), 0.05);
    const t = this.reloj.elapsedTime;

    if (!this.arrastrando) {
      this.angulo += this.inercia + this.velocidad * dt;
      this.inercia *= 0.95;
    }
    this.anillo.rotation.y = this.angulo;
    this.anillo.position.y = Math.sin(t * 1.2) * 0.04;

    const cam = this.camara;
    cam.position.x += (this.raton.x * 0.9 - cam.position.x) * 0.05;
    cam.position.y += (0.6 - this.raton.y * 0.6 - cam.position.y) * 0.05;
    cam.position.z = this.distancia;
    cam.lookAt(0, 0, 0);

    const pos = this.particulas.geometry.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) - (this.velocidadesParticulas[i] ?? 0.2) * dt;
      if (y < -2.8) y = 2.8;
      pos.setY(i, y);
      pos.setX(i, pos.getX(i) + Math.sin(t + i) * 0.002);
    }
    pos.needsUpdate = true;

    this.renderer.render(this.escena, cam);
  };
}
