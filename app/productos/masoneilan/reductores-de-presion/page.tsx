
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

      {/* ====================================================== */}
      {/* PRODUCT HEADER */}
      {/* ====================================================== */}

      <section className="bg-slate-950 px-6 py-16">

        <div className="mx-auto max-w-7xl">

          <p className="font-bold uppercase tracking-[0.25em] text-blue-400">
            MASONEILAN
          </p>

          <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
            Reductores de presion
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Reguladores Masoneilan® diseñados para mantener una presión de salida estable y precisa, 
          ofreciendo seguridad, eficiencia y confiabilidad en sistemas de distribución y control de fluidos.
          </p>

        </div>

      </section>


      {/* ====================================================== */}
      {/* PRODUCT 1 */}
      {/* ====================================================== */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* IMAGE */}
<div
  className="
    flex
    min-h-[420px]
    items-center
    justify-center
    rounded-2xl
    border
    border-slate-200
    bg-white
    p-10
    shadow-sm
    transition-all
    duration-500
    ease-out
    hover:-translate-y-1
    hover:shadow-xl
  "
>
  <img
    src="/masoneilan/mn-regulators-model-171-172-side-image-520x390.png"
    alt="piloto regulador de valvula"
    className="
      max-h-[420px]
      w-auto
      max-w-full
      object-contain
      transition-transform
      duration-500
      ease-out
      hover:scale-105
    "
  />
</div>


            {/* INFORMATION */}

            <div>

              <p className="font-bold uppercase tracking-widest text-blue-600">
                MASONEILAN®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
              Serie Masoneilan 172: Regulador reductor de presión accionado directamente mediante resorte
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
           Los reguladores de presión Masoneilan serie 172, de accionamiento directo y con resorte, 
           regulan la presión de salida. Están disponibles en tamaños de cuerpo de ½” a 2” (DN15 a DN50) y 
           se pueden suministrar con una amplia gama de conexiones. Su diseño con brida atornillada ofrece 
           flexibilidad para adaptarse a las dimensiones de contacto entre caras según sea necesario, 
           simplificando la sustitución de las unidades existentes. Estos reguladores presentan un diseño 
           compacto y una construcción robusta para soportar condiciones adversas, además de ser fáciles de instalar y mantener.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/contacto"
                  className="
                    rounded-md
                    bg-blue-600
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-white
                    transition
                    hover:bg-blue-700
                  "
                >
                  SOLICITAR COTIZACIÓN
                </a>


                {/* FICHA TÉCNICA */}

                <a
                  href="/masoneilan/BHMN-171-172-TS-31534B-0820-English.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    rounded-md
                    border
                    border-slate-200
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-slate-700
                    transition
                    hover:border-blue-600
                    hover:text-blue-600
                  "
                >
                  VER FICHA TÉCNICA
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

        {/* ====================================================== */}
      {/* PRODUCT 2 */}
      {/* ====================================================== */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* IMAGE */}
<div
  className="
    flex
    min-h-[420px]
    items-center
    justify-center
    rounded-2xl
    border
    border-slate-200
    bg-white
    p-10
    shadow-sm
    transition-all
    duration-500
    ease-out
    hover:-translate-y-1
    hover:shadow-xl
  "
>
  <img
    src="/masoneilan/mn-regulators-model-173-side-image-520x390.png"
    alt="piloto regulador de valvula"
    className="
      max-h-[420px]
      w-auto
      max-w-full
      object-contain
      transition-transform
      duration-500
      ease-out
      hover:scale-105
    "
  />
</div>


            {/* INFORMATION */}

            <div>

              <p className="font-bold uppercase tracking-widest text-blue-600">
                MASONEILAN®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
             Regulador de contrapresión de accionamiento directo con resorte, serie Masoneilan 173
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
          Los reguladores de presión o contrapresión Masoneilan Serie 173, de accionamiento directo y con resorte, 
          están diseñados para servicio de vapor, gas y líquidos. Se ofrecen en tamaños de cuerpo de ½” a 2” (DN15 a DN50). 
          Estos reguladores están diseñados para un uso industrial continuo y exigente, garantizando años de servicio confiable.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/contacto"
                  className="
                    rounded-md
                    bg-blue-600
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-white
                    transition
                    hover:bg-blue-700
                  "
                >
                  SOLICITAR COTIZACIÓN
                </a>


                {/* FICHA TÉCNICA */}

                <a
                  href="/masoneilan/BHMN-173-TS-20228E-0920-English.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    rounded-md
                    border
                    border-slate-200
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-slate-700
                    transition
                    hover:border-blue-600
                    hover:text-blue-600
                  "
                >
                  VER FICHA TÉCNICA
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

           {/* ====================================================== */}
      {/* PRODUCT 3 */}
      {/* ====================================================== */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* IMAGE */}
<div
  className="
    flex
    min-h-[420px]
    items-center
    justify-center
    rounded-2xl
    border
    border-slate-200
    bg-white
    p-10
    shadow-sm
    transition-all
    duration-500
    ease-out
    hover:-translate-y-1
    hover:shadow-xl
  "
>
  <img
    src="/masoneilan/mn-regulators-model-174-side-image-520x390.png"
    alt="piloto regulador de valvula"
    className="
      max-h-[420px]
      w-auto
      max-w-full
      object-contain
      transition-transform
      duration-500
      ease-out
      hover:scale-105
    "
  />
</div>


            {/* INFORMATION */}

            <div>

              <p className="font-bold uppercase tracking-widest text-blue-600">
                MASONEILAN®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
             Masoneilan 174 Series: Spring Loaded, Direct-Operated Reducing or Back-Pressure Regulator
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
          Los reguladores de la serie 174 de Masoneilan son dispositivos de acción directa y carga por resorte, 
          diseñados para aplicaciones de reducción o alivio de presión en diversos entornos industriales. Su diafragma 
          de gran superficie permite un control más preciso en ajustes de baja presión, mientras que su diseño de palanca
           garantiza un excelente cierre estanco. Estos reguladores están disponibles en tamaños de cuerpo que van desde ½” 
           hasta 1½” (DN15 a DN40), con una presión de entrada máxima de 145 psig (10 barg). Su construcción sencilla los hace 
           altamente versátiles, además de fáciles de instalar y mantener.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/contacto"
                  className="
                    rounded-md
                    bg-blue-600
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-white
                    transition
                    hover:bg-blue-700
                  "
                >
                  SOLICITAR COTIZACIÓN
                </a>


                {/* FICHA TÉCNICA */}

                <a
                  href="/masoneilan/BHMN-174-TS-20226C-0820-English.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    rounded-md
                    border
                    border-slate-200
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-slate-700
                    transition
                    hover:border-blue-600
                    hover:text-blue-600
                  "
                >
                  VER FICHA TÉCNICA
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

       {/* ====================================================== */}
      {/* PRODUCT 4 */}
      {/* ====================================================== */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* IMAGE */}
<div
  className="
    flex
    min-h-[420px]
    items-center
    justify-center
    rounded-2xl
    border
    border-slate-200
    bg-white
    p-10
    shadow-sm
    transition-all
    duration-500
    ease-out
    hover:-translate-y-1
    hover:shadow-xl
  "
>
  <img
    src="/masoneilan/mn-regulators-model-526-side-image-520x390_0.png"
    alt="piloto regulador de valvula"
    className="
      max-h-[420px]
      w-auto
      max-w-full
      object-contain
      transition-transform
      duration-500
      ease-out
      hover:scale-105
    "
  />
</div>


            {/* INFORMATION */}

            <div>

              <p className="font-bold uppercase tracking-widest text-blue-600">
                MASONEILAN®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Reguladores de presión, contrapresión y presión diferencial de la serie Masoneilan 525-526
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
         Los reguladores modelos 525 y 526 están diseñados para usarse con los actuadores de la serie 10900
          en aplicaciones de reducción de presión, contrapresión y presión diferencial. 
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/contacto"
                  className="
                    rounded-md
                    bg-blue-600
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-white
                    transition
                    hover:bg-blue-700
                  "
                >
                  SOLICITAR COTIZACIÓN
                </a>


                {/* FICHA TÉCNICA */}

                <a
                  href="/masoneilan/BHMN-525-526-TS-19536D-1025-English.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    rounded-md
                    border
                    border-slate-200
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-slate-700
                    transition
                    hover:border-blue-600
                    hover:text-blue-600
                  "
                >
                  VER FICHA TÉCNICA
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>

       {/* ====================================================== */}
      {/* PRODUCT 5 */}
      {/* ====================================================== */}

      <section className="px-6 py-24">

        <div className="mx-auto max-w-7xl">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* IMAGE */}
<div
  className="
    flex
    min-h-[420px]
    items-center
    justify-center
    rounded-2xl
    border
    border-slate-200
    bg-white
    p-10
    shadow-sm
    transition-all
    duration-500
    ease-out
    hover:-translate-y-1
    hover:shadow-xl
  "
>
  <img
    src="/masoneilan/mn-regulators-model-535h-side-image-520x390_0.png"
    alt="piloto regulador de valvula"
    className="
      max-h-[420px]
      w-auto
      max-w-full
      object-contain
      transition-transform
      duration-500
      ease-out
      hover:scale-105
    "
  />
</div>


            {/* INFORMATION */}

            <div>

              <p className="font-bold uppercase tracking-widest text-blue-600">
                MASONEILAN®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
            Regulador de presión Masoneilan 535H-536H para reducción, contrapresión y servicio diferencial
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
        Los reguladores de presión Masoneilan Modelo 535H / 536H de Baker Hughes están diseñados para proporcionar 
        presiones reducidas precisas de aire, líquido, vapor saturado y sobrecalentado. Están disponibles en tamaños 
        de ¾", 1", 1 ½" y 2", con área completa y ajuste reducido para aplicaciones de flujo pequeño a moderado donde 
        se requiere un cierre de clase IV o VI según IEC 60534-4/ANSI/FCI 70.2. 
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/contacto"
                  className="
                    rounded-md
                    bg-blue-600
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-white
                    transition
                    hover:bg-blue-700
                  "
                >
                  SOLICITAR COTIZACIÓN
                </a>


                {/* FICHA TÉCNICA */}

                <a
                  href="/masoneilan/BHMN-535H-536H-535V-TS-30691C-1224-English.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    rounded-md
                    border
                    border-slate-200
                    px-7
                    py-4
                    text-center
                    font-bold
                    text-slate-700
                    transition
                    hover:border-blue-600
                    hover:text-blue-600
                  "
                >
                  VER FICHA TÉCNICA
                </a>

              </div>

            </div>

          </div>

        </div>

      </section>


        {/* ====================================================== */}
      {/* BACK TO PRODUCTS */}
      {/* ====================================================== */}

      <section className="px-6 py-16">

        <div className="mx-auto max-w-7xl text-center">

          <a
            href="/productos"
            className="
              inline-block
              font-bold
              text-blue-600
              transition
              hover:text-blue-800
            "
          >
            ← Regresar a productos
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