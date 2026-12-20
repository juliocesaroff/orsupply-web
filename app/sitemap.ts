
import type { MetadataRoute } from "next";

const BASE_URL = "https://www.orsupply.com.mx";

const rutas = [
  "/",
  "/nosotros",
  "/productos",
  "/servicios",
  "/contacto",

  // ASHCROFT
  "/productos/ashcroft/accesorios",
  "/productos/ashcroft/instrumentos",
  "/productos/ashcroft/interruptores",
  "/productos/ashcroft/manometros",
  "/productos/ashcroft/sellos-de-diafragma",
  "/productos/ashcroft/temperatura",
  "/productos/ashcroft/termopozos",
  "/productos/ashcroft/transductores-y-transmisiones",

  // BECKER
  "/productos/becker/actuadores-tipo-piston",
  "/productos/becker/anti-surge-valves",
  "/productos/becker/emergency-shutdown-valve",
  "/productos/becker/piloto-regulador-de-valvula",
  "/productos/becker/t-ball-control-valves",
  "/productos/becker/valve-positioners",

  // CONSOLIDATED
  "/productos/consolidated/asme-section-i-proteccion-de-calderas",
  "/productos/consolidated/asme-section-viii-recipientes-sujetos-a-presion",
  "/productos/consolidated/operadas-con-piloto",

  // HP VALVES
  "/productos/hp-valves/control-valves",
  "/productos/hp-valves/isolation-valves",
  "/productos/hp-valves/steam-conditioning-valves",

  // MASONEILAN
  "/productos/masoneilan/instrumentacion",
  "/productos/masoneilan/reductores-de-presion",
  "/productos/masoneilan/transmisor-de-nivel",
  "/productos/masoneilan/valvulas-de-control-tipo-globo",
  "/productos/masoneilan/valvulas-de-control-tipo-rotatoria",
  "/productos/masoneilan/valvulas-de-uso-severo",

  // MOONEY
  "/productos/mooney/pilotos-serie-20",
  "/productos/mooney/regulador-flexflo-900te",
  "/productos/mooney/regulador-flow-max",
  "/productos/mooney/regulador-money-flowgrid",
  "/productos/mooney/slam-shut-regulador",

  // NUOVO PIGNONE VALVES
  "/productos/nuovo-pignone-valves/informacion-general",

  // ROTORK
  "/productos/rotork/electric-actuators-and-control-systems",
  "/productos/rotork/fluid-power-actuators-and-control-systems",
  "/productos/rotork/instrumentation-and-control",
  "/productos/rotork/network-control-systems",
  "/productos/rotork/valve-gear-operators-and-accessories",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return rutas.map((ruta) => ({
    url: `${BASE_URL}${ruta}`,
    lastModified: new Date(),
    changeFrequency:
      ruta === "/" ? "weekly" : "monthly",
    priority:
      ruta === "/" ? 1 :
      ruta === "/productos" ? 0.9 :
      ruta === "/servicios" || ruta === "/contacto" ? 0.8 :
      ruta.startsWith("/productos/") ? 0.7 : 0.8,
  }));
}
