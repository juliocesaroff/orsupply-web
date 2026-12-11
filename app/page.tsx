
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
            <span>✉ contacto@orsupply.com.mx</span>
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


      
{/* =========================
    HERO PRINCIPAL
========================= */}
<section className="relative isolate min-h-[560px] overflow-hidden bg-[#07142b]">
  <img
    src="/images/hero-refineria-valvula.png"
    alt="Refinería y válvula de control industrial"
    className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
  />
  <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061329] via-[#061329]/90 to-[#061329]/15" />

  <div className="mx-auto flex min-h-[560px] max-w-7xl items-center px-6 py-20">
    <div className="max-w-2xl text-white">
      

      <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">
        Soluciones para la
        <span className="block text-blue-400">
          industria petrolera
        </span>
      </h1>

      <p className="mt-6 max-w-xl text-base leading-8 text-slate-200 md:text-lg">
        Comercialización, suministro y servicios especializados
        para válvulas de control, instrumentación y equipos
        utilizados en la industria energética.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <a
          href="/contacto"
          className="rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-700"
        >
          SOLICITAR COTIZACIÓN →
        </a>

         <a
          href="/productos"
           className="rounded-lg bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-lg transition hover:bg-blue-700"
        >
          VER PRODUCTOS →
        </a>

      
      </div>
    </div>
  </div>
</section>

{/* =========================
    FORTALEZAS
========================= */}
<section className="border-b border-slate-200 bg-white py-8">
  <div className="mx-auto grid max-w-7xl gap-7 px-6 sm:grid-cols-2 lg:grid-cols-4">

    {[



      {
        icon: "◇",
        title: "Calidad",
        description: "Productos y servicios confiables.",
      },
      {
        icon: "⬡",
        title: "Seguridad",
        description: "Enfoque en la operación segura y continua.",
      },
      {
        icon: "⚙",
        title: "Especialización",
        description: "Experiencia técnica en válvulas e instrumentación.",
      },
      {
        icon: "↔",
        title: "Atención cercana",
        description: "Acompañamiento en cada requerimiento.",
      },
    ].map((item) => (
      <div
        key={item.title}
        className="flex items-center gap-4 border-slate-200 lg:border-r lg:last:border-r-0"
      >
        <span className="text-4xl text-blue-600">{item.icon}</span>
        <div>
          <h3 className="font-bold text-slate-900">{item.title}</h3>
          <p className="mt-1 text-sm leading-5 text-slate-600">
            {item.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>

{/* =========================
    NOSOTROS
========================= */}
<section className="bg-slate-50 py-20 md:py-24">
  <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">

    <div className="overflow-hidden rounded-2xl shadow-lg">
      <img
        src="/images/nosotros-refineria.png"
        alt="Instalaciones de la industria petrolera"
        className="h-[300px] w-full object-cover md:h-[380px]"
      />
    </div>

    <div>
      <p className="mb-4 text-sm font-bold tracking-[0.2em] text-blue-600">
        NOSOTROS
      </p>

      <h2 className="text-3xl font-extrabold leading-tight text-slate-950 md:text-4xl">
        Experiencia y soluciones para la industria
      </h2>

      <p className="mt-6 leading-8 text-slate-600">
        En ORSUPPLY ofrecemos soluciones especializadas para
        aplicaciones industriales, con enfoque en equipos,
        instrumentación y válvulas utilizadas en el sector
        petrolero y energético.
      </p>

      <p className="mt-4 leading-8 text-slate-600">
        Somos una empresa mexicana con una visión de crecimiento,
        comprometida con brindar atención cercana, calidad y
        soluciones que contribuyan a la confiabilidad de las
        operaciones de nuestros clientes.
      </p>

      <a
        href="/nosotros"
        className="mt-7 inline-flex rounded-lg bg-blue-600 px-7 py-3 font-bold text-white transition hover:bg-blue-700"
      >
        CONÓCENOS →
      </a>
    </div>
  </div>
</section>

{/* =========================
    MARCAS
========================= */}
<section className="bg-white py-20">
  <div className="mx-auto max-w-7xl px-6">

    <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-blue-600">
          PRODUCTOS
        </p>
        <h2 className="text-3xl font-extrabold text-slate-950 md:text-4xl">
          Marcas que comercializamos
        </h2>
      </div>

      <p className="max-w-md leading-7 text-slate-600">
        Consulta nuestras principales líneas de productos
        y soluciones para aplicaciones industriales.
      </p>
    </div>

   <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
  {[
    "ASHCROFT",
    "BECKER",
    "CONSOLIDATED",
    "MASONEILAN",
    "MOONEY",
    "HP VALVES",
    "ROTORK",
    "NUOVO PIGNONE VALVES",
  ].map((brand) => (
    <button
      key={brand}
      type="button"
      className="flex min-h-[90px] w-full items-center justify-center rounded-xl border border-slate-200 bg-white p-5 text-center text-base font-extrabold tracking-tight text-slate-800 shadow-sm transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-md"
    >
      {brand}
    </button>
  ))}
</div>
  </div>
</section>

{/* =========================
    SERVICIOS
========================= */}
<section className="bg-slate-50 py-20">
  <div className="mx-auto max-w-7xl px-6">

    <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div>
        <p className="mb-3 text-sm font-bold tracking-[0.2em] text-blue-600">
          SERVICIOS
        </p>
        <h2 className="text-3xl font-extrabold text-slate-950 md:text-4xl">
          Servicios especializados
        </h2>
      </div>

      <p className="max-w-md leading-7 text-slate-600">
        Mantenimiento, integración y soporte técnico
        para la confiabilidad de tus operaciones.
      </p>
    </div>

    <div className="grid gap-7 md:grid-cols-3">

  <button
    type="button"
    className="w-full rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
  >
    <div className="text-4xl text-blue-600">⚙</div>
    <h3 className="mt-4 text-xl font-bold text-slate-950">
      Mantenimiento de válvulas
    </h3>
    <p className="mt-3 leading-7 text-slate-600">
      Servicios de mantenimiento y atención especializada
      para válvulas de control.
    </p>
  </button>

  <button
    type="button"
    className="w-full rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
  >
    <div className="text-4xl text-blue-600">◉</div>
    <h3 className="mt-4 text-xl font-bold text-slate-950">
      Suministro industrial
    </h3>
    <p className="mt-3 leading-7 text-slate-600">
      Suministro de equipos, refacciones e instrumentación
      para aplicaciones industriales.
    </p>
  </button>

  <button
    type="button"
    className="w-full rounded-xl border border-slate-200 border-l-4 border-l-blue-600 bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
  >
    <div className="text-4xl text-blue-600">⌕</div>
    <h3 className="mt-4 text-xl font-bold text-slate-950">
      Soporte técnico
    </h3>
    <p className="mt-3 leading-7 text-slate-600">
      Asesoría técnica para la selección y aplicación
      de equipos y soluciones industriales.
    </p>
  </button>

</div>

    <div className="mt-9 text-center">
      <a
        href="/servicios"
        className="inline-block rounded-lg border border-blue-600 px-7 py-3 font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
      >
        CONOCE TODOS LOS SERVICIOS →
      </a>
    </div>
  </div>
</section>

{/* =========================
    BANNER COTIZACIÓN
========================= */}
<section className="bg-white px-6 py-16">
  <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-blue-900 shadow-lg">

    <img
      src="/images/banner-cotizacion-pumpjack.png"
      alt="Equipo de extracción de petróleo"
      className="absolute inset-0 h-full w-full object-cover"
    />

    <div className="absolute inset-0 bg-gradient-to-r from-blue-900 via-blue-900/90 to-blue-900/10" />

    <div className="relative max-w-3xl px-8 py-14 text-white md:px-12 md:py-16">
      <h2 className="text-3xl font-extrabold md:text-4xl">
        ¿Necesitas una cotización?
      </h2>

      <p className="mt-4 leading-7 text-blue-100">
        Ponte en contacto con nuestro equipo y cuéntanos
        qué solución necesitas.
      </p>

      <a
        href="/contacto"
        className="mt-7 inline-flex rounded-lg bg-white px-7 py-4 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
      >
        CONTACTARNOS →
      </a>
    </div>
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
                  contacto@orsupply.com.mx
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