
"use client";

import { useState } from "react";
import { Turnstile } from "@marsidev/react-turnstile";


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
  const [enviando, setEnviando] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
const [captchaKey, setCaptchaKey] = useState(0);
const [estado, setEstado] = useState<{
  tipo: "exito" | "error";
  mensaje: string;
} | null>(null);

async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  setEstado(null);

  if (!turnstileToken) {
    setEstado({
      tipo: "error",
      mensaje: "Completa la verificación de seguridad antes de enviar.",
    });
    return;
  }

  setEnviando(true);

  const form = event.currentTarget;
  const datos = new FormData(form);

  try {
    const response = await fetch("/api/contacto", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        nombre: String(datos.get("nombre") ?? "").trim(),
        email: String(datos.get("email") ?? "").trim(),
        telefono: String(datos.get("telefono") ?? "").trim(),
        ciudad: String(datos.get("ciudad") ?? "").trim(),
        empresa: String(datos.get("empresa") ?? "").trim(),
        mensaje: String(datos.get("mensaje") ?? "").trim(),
        turnstileToken,
      }),
    });

    const resultado = await response.json();

    if (!response.ok) {
      throw new Error(resultado.error || "No fue posible enviar el mensaje.");
    }

    form.reset();
    setTurnstileToken(null);
    setCaptchaKey((actual) => actual + 1);

    setEstado({
      tipo: "exito",
      mensaje: "¡Gracias por contactarnos! Tu mensaje se envió correctamente.",
    });
  } catch (error) {
    console.error("Error al enviar el mensaje:", error);

    setTurnstileToken(null);
    setCaptchaKey((actual) => actual + 1);

    setEstado({
      tipo: "error",
      mensaje:
        error instanceof Error
          ? error.message
          : "No fue posible enviar tu mensaje. Inténtalo nuevamente.",
    });
  } finally {
    setEnviando(false);
  }
}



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


{/* CUERPO DE LA PAGINA DE CONTACTO */}
<main className="bg-slate-50">

  {/* ENCABEZADO */}
  <section className="bg-slate-950 py-20 text-white">
    <div className="mx-auto max-w-7xl px-6">
      <span className="text-sm font-bold uppercase tracking-[0.25em] text-blue-400">
        ORSUPPLY
      </span>

      <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">
        Estamos para atenderte
      </h1>

      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
        Contáctanos para solicitar información, cotizaciones o asesoría
        sobre nuestras soluciones para la industria petrolera y energética.
        Nuestro equipo está listo para atender tus requerimientos.
      </p>
    </div>
  </section>

  {/* CONTACTO Y FORMULARIO */}
  <section className="py-20">
    <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-5">

      {/* INFORMACION DE CONTACTO */}
      <div className="lg:col-span-2">
        <h2 className="text-2xl font-bold text-slate-900">
          Información de contacto
        </h2>

        <p className="mt-4 leading-7 text-slate-600">
          Estamos comprometidos con ofrecer atención especializada y
          soluciones confiables para las necesidades de tu empresa.
        </p>

        <div className="mt-10 space-y-8">

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <span className="text-xl">✉</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Correo electrónico</h3>
              <a href="mailto:contacto@orsupply.com.mx" className="mt-1 text-slate-600 hover:text-blue-700">
                contacto@orsupply.com.mx
              </a>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <span className="text-xl">⌖</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Ubicación</h3>
              <p className="mt-1 text-slate-600">
                Villahermosa, Tabasco, México
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-700">
              <span className="text-xl">◷</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Atención comercial</h3>
              <p className="mt-1 text-slate-600">
                Solicita información sobre nuestros productos y servicios.
              </p>
            </div>
          </div>

        </div>

        <div className="mt-12 rounded-xl bg-slate-900 p-7 text-white">
          <h3 className="text-lg font-bold">
            ¿Necesitas una cotización?
          </h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            Compártenos los detalles de tu requerimiento y nos pondremos
            en contacto contigo para brindarte atención personalizada.
          </p>
        </div>
      </div>

      {/* FORMULARIO */}
      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm md:p-10 lg:col-span-3">
        <h2 className="text-2xl font-bold text-slate-900">
          Envíanos un mensaje
        </h2>

        <p className="mt-2 text-slate-600">
          Completa el siguiente formulario y nos pondremos en contacto contigo.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          
          <p className="text-xs leading-5 text-slate-500">
  Los campos marcados con * son obligatorios.
</p>

{estado && (
  <div
    role="status"
    className={`rounded-lg p-4 text-sm font-medium ${
      estado.tipo === "exito"
        ? "bg-green-50 text-green-700"
        : "bg-red-50 text-red-700"
    }`}
  >
    {estado.mensaje}
  </div>
)}


          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="nombre" className="mb-2 block text-sm font-semibold text-slate-700">
                Nombre completo *
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                placeholder="Tu nombre"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                Correo electrónico *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                placeholder="nombre@empresa.com"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label htmlFor="telefono" className="mb-2 block text-sm font-semibold text-slate-700">
                Teléfono *
              </label>
              <input
                id="telefono"
                name="telefono"
                type="tel"
                required
                placeholder="+52 000 000 0000"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div>
              <label htmlFor="ciudad" className="mb-2 block text-sm font-semibold text-slate-700">
                Ciudad *
              </label>
              <input
                id="ciudad"
                name="ciudad"
                type="text"
                required
                placeholder="Ciudad y estado"
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div>
            <label htmlFor="empresa" className="mb-2 block text-sm font-semibold text-slate-700">
              Empresa
            </label>
            <input
              id="empresa"
              name="empresa"
              type="text"
              placeholder="Nombre de tu empresa"
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label htmlFor="mensaje" className="mb-2 block text-sm font-semibold text-slate-700">
              Mensaje *
            </label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows={5}
              required
              placeholder="Cuéntanos cómo podemos ayudarte..."
              className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <p className="text-xs leading-5 text-slate-500">
            Los campos marcados con * son obligatorios.
          </p>

          <div className="space-y-2">
  <Turnstile
    key={captchaKey}
    siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
    onSuccess={(token) => setTurnstileToken(token)}
    onExpire={() => setTurnstileToken(null)}
    onError={() => setTurnstileToken(null)}
  />
</div>

          
<button
  type="submit"
  disabled={enviando || !turnstileToken}
  className="w-full rounded-lg bg-blue-700 px-6 py-4 font-bold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
>
  {enviando ? "Enviando..." : "Enviar mensaje →"}
</button>


        </form>
      </div>

    </div>
  </section>
</main>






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