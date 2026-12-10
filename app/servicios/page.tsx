
"use client";

import { useState } from "react";

const marcas = [
  {
    nombre: "Ashcroft",
    slug: "ashcroft",
    productos: [
      "Accesorios",
      "Instrumentos",
      "Interruptores",
      "Manómetros",
      "Sellos de diafragma",
      "Temperatura",
      "Termopozos",
      "Transductores y transmisiones",
    ],
  },
  {
    nombre: "Becker",
    slug: "becker",
    productos: [
      "Actuadores tipo pistón",
      "Anti-surge valves",
      "T-ball control valves",
      "Piloto regulador de válvula",
      "Emergency shutdown valve",
      "Valve positioners",
    ],
  },
  {
    nombre: "Consolidated",
    slug: "consolidated",
    productos: [
      "ASME Section I - Protección de calderas",
      "ASME Section VIII - Recipientes sujetos a presión",
      "Operadas con piloto",
    ],
  },
  {
    nombre: "Masoneilan",
    slug: "masoneilan",
    productos: [
      "Instrumentación",
      "Reductores de presión",
      "Transmisor de nivel",
      "Válvulas de control tipo globo",
      "Válvulas de control tipo rotatoria",
      "Válvulas de uso severo",
    ],
  },
  {
    nombre: "Mooney",
    slug: "mooney",
    productos: [
      "Regulador Money Flowgrid",
      "Slam shut regulador",
      "Regulador Flow Max",
      "Pilotos serie 20",
      "Regulador FLEXFLO 900TE",
    ],
  },
  {
    nombre: "HP Valves",
    slug: "hp-valves",
    productos: [
      "Isolation valves",
      "Steam conditioning valves",
      "Control valves",
    ],
  },
  {
    nombre: "Rotork",
    slug: "rotork",
    productos: [
      "Electric actuators and control systems",
      "Network control systems",
      "Valve gear operators and accessories",
      "Fluid power actuators and control systems",
      "Instrumentation and control",
    ],
  },
  {
    nombre: "Nuovo Pignone Valves",
    slug: "nuovo-pignone-valves",
    productos: ["Información general"],
  },
];

function crearSlug(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function obtenerRutaProducto(marcaSlug: string, producto: string) {
  const slug = crearSlug(producto);

  // Ajustes para conservar las rutas existentes
  const ajustes: Record<string, string> = {
    "mooney|regulador-flow-max": "regulador-flow-max",
    "mooney|regulador-money-flowgrid": "regulador-money-flowgrid",
  };

  const rutaSlug = ajustes[`${marcaSlug}|${slug}`] ?? slug;

  return `/productos/${marcaSlug}/${rutaSlug}`;
}

const brands = Object.keys(marcas);

type Servicio = {
  numero: string;
  titulo: string;
  descripcion: string;
};

const servicios: Servicio[] = [
  {
    numero: "01",
    titulo: "Pruebas de hermeticidad",
    descripcion: "Verificación de fugas en válvulas de control y manuales.",
  },
  {
    numero: "02",
    titulo: "Pruebas hidrostáticas",
    descripcion: "Pruebas de presión a cuerpos de válvulas.",
  },
  {
    numero: "03",
    titulo: "Calibraciones",
    descripcion: "Calibración de posicionadores, accesorios y válvulas de seguridad.",
  },
  {
    numero: "04",
    titulo: "Niveles neumáticos y digitales",
    descripcion: "Mantenimiento, calibración y pruebas de funcionamiento.",
  },
  {
    numero: "05",
    titulo: "Mantenimiento a instrumentos",
    descripcion: "Mantenimiento y calibración de transmisores y medidores de flujo.",
  },
  {
    numero: "06",
    titulo: "EVT PRO 2.0",
    descripcion: "Calibración en línea de válvulas de seguridad PSV.",
  },
  {
    numero: "07",
    titulo: "Válvulas de control",
    descripcion: "Mantenimiento integral, limpieza, ensamble y rectificado.",
  },
  {
    numero: "08",
    titulo: "Válvulas de seguridad",
    descripcion: "Mantenimiento, lapeado, rectificado y pruebas.",
  },
  {
    numero: "09",
    titulo: "Válvulas manuales y SDV",
    descripcion: "Mantenimiento de válvulas, actuadores e integración de accesorios.",
  },
  {
    numero: "10",
    titulo: "Sistemas de pintura",
    descripcion: "Recubrimientos, sandblast y control de calidad.",
  },
];

export default function ProductosPage() {
  const [selectedBrand, setSelectedBrand] = useState("Ashcroft");
  const [menuOpen, setMenuOpen] = useState(false);

  const marcaSeleccionada =
    marcas.find((marca) => marca.nombre === selectedBrand) ?? marcas[0];

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* TOP BAR */}
      <div className="hidden bg-slate-950 text-white md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-sm">
          <div className="flex gap-8">
            <span>📍 Villahermosa, Tabasco</span>
            <span>✉ contacto@orsupply.com</span>
          </div>
        </div>
      </div>

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          {/* LOGO */}
          <a href="/#inicio" className="flex items-center">
            <img
              src="/orsupply-logo.png"
              alt="Orsupply"
              className="h-16 w-auto object-contain"
            />
          </a>

          {/* DESKTOP MENU */}
          <nav className="hidden items-center gap-8 lg:flex">

            <a
              href="/#inicio"
              className="font-semibold transition hover:text-blue-600"
            >
              INICIO
            </a>

            <a
              href="/nosotros"
              className="font-semibold transition hover:text-blue-600"
            >
              NOSOTROS
            </a>

            {/* PRODUCTOS - MEGA MENU */}
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2 font-semibold transition hover:text-blue-600"
              >
                PRODUCTOS
                <span className="text-xs">▼</span>
              </button>

              <div
                className="
                  invisible absolute left-1/2 top-full
                  w-[720px] -translate-x-1/2 translate-y-3
                  overflow-hidden rounded-b-lg border border-slate-200
                  bg-white opacity-0 shadow-2xl transition-all duration-200
                  group-hover:visible group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >
                <div className="grid grid-cols-[215px_1fr]">

                  {/* MARCAS */}
                  <div className="bg-slate-50 p-4">
                    <p className="px-3 text-xs font-bold uppercase tracking-widest text-blue-500">
                      PRODUCTOS
                    </p>

                    <h3 className="mb-4 px-3 pt-1 text-lg font-bold text-slate-900">
                      Nuestras marcas
                    </h3>

                    <div className="space-y-1">
                      {marcas.map((marca) => (
                        <button
                          key={marca.slug}
                          type="button"
                          onMouseEnter={() => setSelectedBrand(marca.nombre)}
                          className={`
                            flex w-full items-center justify-between
                            rounded-md px-3 py-3 text-left text-sm
                            font-semibold transition
                            ${
                              selectedBrand === marca.nombre
                                ? "bg-blue-600 text-white"
                                : "text-slate-700 hover:bg-blue-100 hover:text-blue-700"
                            }
                          `}
                        >
                          <span>{marca.nombre}</span>
                          <span className="text-base">→</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* PRODUCTOS DE LA MARCA */}
                  <div className="bg-white p-7">
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-500">
                      LÍNEA DE PRODUCTOS
                    </p>

                    <h3 className="mt-1 border-b border-slate-200 pb-5 text-xl font-black text-slate-900">
                      {marcaSeleccionada.nombre}
                    </h3>

                    <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5">
                      {marcaSeleccionada.productos.map((producto) => (
                        <a
                          key={producto}
                          href={obtenerRutaProducto(
                            marcaSeleccionada.slug,
                            producto
                          )}
                          className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
                        >
                          {producto}
                        </a>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            </div>

            <a
              href="/servicios"
              className="font-semibold transition hover:text-blue-600"
            >
              SERVICIOS
            </a>

           

            <a
              href="/contacto"
              className="rounded-md bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
            >
              CONTACTO
            </a>
          </nav>

          {/* BOTÓN MÓVIL */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-md border border-slate-300 px-3 py-2 lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* MENÚ MÓVIL */}
        {menuOpen && (
          <div className="max-h-[75vh] overflow-y-auto border-t border-slate-200 bg-white px-6 py-5 lg:hidden">
            <nav className="flex flex-col">

              <a
                href="/#inicio"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                INICIO
              </a>

              <a
                href="/nosotros"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                NOSOTROS
              </a>

              {/* PRODUCTOS MÓVIL */}
              <div className="border-b py-4">
                <div className="mb-3 font-semibold">
                  PRODUCTOS
                </div>

                <div className="ml-3 flex flex-col">
                  {marcas.map((marca) => (
                    <div key={marca.slug} className="mb-3">
                      <div className="px-4 py-2 text-sm font-bold text-blue-600">
                        {marca.nombre.toUpperCase()}
                      </div>

                      {marca.productos.map((producto) => (
                        <a
                          key={producto}
                          href={obtenerRutaProducto(marca.slug, producto)}
                          onClick={() => setMenuOpen(false)}
                          className="
                            block border-l-2 border-slate-200
                            px-6 py-3 text-sm text-slate-600
                            transition hover:border-blue-600
                            hover:text-blue-600
                          "
                        >
                          {producto.toUpperCase()}
                        </a>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="/servicios"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                SERVICIOS
              </a>

             

              <a
                href="/contacto"
                onClick={() => setMenuOpen(false)}
                className="mt-4 rounded-md bg-blue-600 px-5 py-3 text-center font-bold text-white"
              >
                CONTACTO
              </a>
            </nav>
          </div>
        )}
      </header>


{/* CUERPO DE SERVICIOS */}

<section className="bg-slate-950 py-24 text-white">
  <div className="mx-auto max-w-7xl px-6">
    <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
      Nuestros servicios
    </p>

    <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
      Soluciones especializadas para la industria petrolera
    </h1>

    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
      En ORSUPPLY ofrecemos soluciones integrales para el
      mantenimiento, calibración y evaluación de válvulas e
      instrumentación industrial. Contamos con servicios
      especializados en campo y taller, enfocados en la
      confiabilidad, seguridad y continuidad operativa.
    </p>

   
  </div>
</section>

{/* LISTADO DE SERVICIOS */}

<section className="py-20">
  <div className="mx-auto max-w-7xl px-6">
    <div className="mb-12 text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">
        Experiencia y soluciones
      </p>

      <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
        Nuestros servicios
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-slate-600">
        Servicios especializados para atender los requerimientos
        de mantenimiento y operación de la industria.
      </p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {servicios.map((servicio) => (
        <article
          key={servicio.numero}
          className="rounded-xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
        >
          <span className="text-sm font-bold text-blue-600">
            {servicio.numero}
          </span>

          <h3 className="mt-4 text-xl font-bold text-slate-900">
            {servicio.titulo}
          </h3>

          <p className="mt-3 text-sm leading-7 text-slate-600">
            {servicio.descripcion}
          </p>
        </article>
      ))}
    </div>
  </div>
</section>


{/* CATÁLOGO PDF */}

<section className="bg-slate-100 py-12 md:py-20">
  <div className="mx-auto max-w-7xl px-4 sm:px-6">
    <div className="grid min-w-0 items-center gap-8 overflow-hidden rounded-2xl bg-slate-950 p-4 text-white sm:p-6 md:grid-cols-2 md:gap-10 md:p-12">
      
      <div className="min-w-0">
        <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-400">
          Catálogo ORSUPPLY
        </p>

        <h2 className="text-3xl font-bold">
          Conoce nuestro catálogo general de servicios
        </h2>

        <p className="mt-5 leading-7 text-slate-300">
          Consulta nuestro documento completo para conocer
          las actividades, alcances y soluciones que ofrecemos
          para la industria petrolera.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="/servicios/Servicios_orsupply.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Ver catálogo PDF ↗
          </a>
        </div>
      </div>

      <div className="min-w-0 w-full overflow-hidden rounded-xl bg-white p-2 shadow-xl sm:p-3">
        <iframe
          src="/servicios/Servicios_orsupply.pdf#view=FitH"
          title="Catálogo general de servicios ORSUPPLY"
          className="block h-[320px] w-full rounded-lg border-0 sm:h-[380px] md:h-[420px]"
        />
      </div>

    </div>
  </div>
</section>


{/* CONTACTO */}

<section className="py-16 text-center">
  <div className="mx-auto max-w-3xl px-6">
    <h2 className="text-3xl font-bold text-slate-900">
      ¿Necesitas alguno de nuestros servicios?
    </h2>

    <p className="mt-4 text-slate-600">
      Contáctanos y compártenos los detalles de tu requerimiento.
      Nuestro equipo podrá orientarte.
    </p>

    <a
      href="/contacto"
      className="mt-7 inline-block rounded-lg bg-blue-700 px-8 py-3 font-bold text-white transition hover:bg-blue-800"
    >
      Contactar a ORSUPPLY →
    </a>
  </div>
</section>







      {/* =====================================================
          FOOTER
      ===================================================== */}
      <footer className="bg-slate-900 text-white">

        <div className="mx-auto max-w-7xl px-4 py-12">

          <div className="grid md:grid-cols-3 gap-10">

            {/* EMPRESA */}
            <div>

              <img
                src="/orsupply-logo.png"
                alt="Orsupply"
                className="h-12 w-auto mb-5 brightness-0 invert"
              />

              <p className="text-slate-400 text-sm leading-relaxed">
                Soluciones para la industria petrolera y energética,
                mediante suministro de equipos, instrumentación y
                servicios especializados.
              </p>

            </div>

            {/* ENLACES */}
            <div>

              <h3 className="font-bold mb-4">
                ENLACES
              </h3>

              <div className="flex flex-col gap-2 text-sm text-slate-400">

                <a
                  href="/"
                  className="hover:text-white transition"
                >
                  Inicio
                </a>

                <a
                  href="/nosotros"
                  className="hover:text-white transition"
                >
                  Nosotros
                </a>

                <a
                  href="/productos"
                  className="hover:text-white transition"
                >
                  Productos
                </a>

                <a
                  href="/servicios"
                  className="hover:text-white transition"
                >
                  Servicios
                </a>

                

                <a
                  href="/contacto"
                  className="hover:text-white transition"
                >
                  Contacto
                </a>

              </div>

            </div>

            {/* CONTACTO */}
            <div>

              <h3 className="font-bold mb-4">
                CONTACTO
              </h3>

              <div className="space-y-2 text-sm text-slate-400">

                <p>
                  Villahermosa, Tabasco
                </p>

                <p>
                  contacto@orsupply.com
                </p>

              </div>

            </div>

          </div>

          <p>
          © 2026 Orsupply. Todos los derechos reservados.
        </p>

        </div>

      </footer>

    </main>
  );
}