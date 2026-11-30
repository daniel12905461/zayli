import type { Configuracion } from "./tipos";

// ====== EDITA AQUÍ ======
export const CONFIG: Configuracion = {
  nombre: "Zayli",
  ultimoDia: 25, // Navidad
  claveAdmin: "cambiame", // para ver todo: entra una vez a  #/?clave=cambiame

  // Cada día se abre solo a las 00:00 de su fecha (hora del celular de ella):
  // el día 1 el 1 de diciembre, el día 2 el 2 de diciembre, etc.
  // El contenido de cada día vive en src/dias/DiaN.vue
  anio: 2026,
  mes: 12, // diciembre

  // Mensajes para quien intenta entrar a un día que aún no llega (se elige uno al azar)
  bloqueados: [
    "La curiosidad mató al gato 🐈‍⬛… y no quiero perderte. Vuelve cuando se abra este día.",
    "Ay Zayli, qué curiosa saliste 👀. Esta sorpresa todavía está en el horno.",
    "Detectamos intento de espoileo 🚨. Tu novio ya fue notificado.",
    "Sé paciente, mi amor. Las mejores rosas florecen a su hora 🌹",
    "Todavía no está listo, pero que quieras verlo me da ternura 🥹"
  ]
};
