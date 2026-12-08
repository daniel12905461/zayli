export type Tema = "rojo" | "verde" | "blanco" | "navidad";
export type Variante = "anillo" | "carta";

/** Datos que recibe la plantilla de cada día */
export interface DatosDia {
  numero: number;
  titulo: string;
  /** Un texto o una lista de párrafos */
  mensaje: string | string[];
  detalle?: string;
  /** Enlace de una canción u otra página */
  enlace?: string;
  /** Si se muestra la tarjeta del mensaje */
  mostrarTarjeta?: boolean;
  /** Rutas de fotos dentro de public/, ej "img/5-a.jpg" */
  fotos?: string[];
  tema?: Tema;
  /** anillo = fotos en 3D + tarjeta · carta = solo tarjeta grande */
  variante?: Variante;
  /** Emojis que caen */
  efecto?: string[];
  /** Emojis flotantes de fondo */
  fondo?: string[];
}

export interface Configuracion {
  nombre: string;
  ultimoDia: number;
  claveAdmin: string;
  /** Año y mes en que se abren los días (el día N se abre el día N de ese mes) */
  anio: number;
  mes: number;
  bloqueados: string[];
}
