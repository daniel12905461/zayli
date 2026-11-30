colocar import { readFileSync, writeFileSync } from "node:fs";
const archivo = "src/dias/Dia1.vue";
const viejo = "veinticinco sorpresas, uno por cada día";
const nuevo = "veinticinco sorpresas, una por cada día";
const texto = readFileSync(archivo, "utf8");
writeFileSync(archivo, texto.replace(viejo, nuevo), "utf8");
writeFileSync("cambiar-texto.log", readFileSync(archivo, "utf8").includes(nuevo) ? "ok" : "FALLÓ", "utf8");
