"use client";

import { useState } from "react";

const productsByBrand = {
   ASHCROFT: [
    "ACCESORIOS",
    "INSTRUMENTOS",
    "INTERRUPTORES",
    "MANÓMETROS",
    "SELLOS DE DIAFRAGMA",
    "TEMPERATURA",
    "TERMOPOZOS",
    "TRANSDUCTORES Y TRANSMISIONES",
  ],
  BECKER: [
    "ACTUADORES TIPO PISTON",
    "ANTI-SURGE VALVES",
    "T-BALL CONTROL VALVES",
    "PILOTO REGULADOR DE VALVULA",
    "EMERGENCY SHUTDOWN VALVE",
    "VALVE POSITIONERS",
  ],
  CONSOLIDATED: [
    "ASME SECTION I PROTECCION DE CALDERAS",
    "ASME SECTION VIII RECIPIENTES SUJETOS A PRESION",
    "OPERADAS CON PILOTO",
  ],
  
  
  MASONEILAN: [
    "INSTRUMENTACION",
    "REDUCTORES DE PRESION",
    "TRANSMISOR DE NIVEL",
    "VALVULAS DE CONTROL TIPO GLOBO",
    "VALVULAS DE CONTROL TIPO ROTATORIA",
    "VALVULAS DE USO SEVERO",
  ],
  MOONEY: [
    "REGULADOR MONEY FLOWGRID",
    "SLAM SHUT REGULADOR",
    "REGULADOR FLOWMAX",
    "PILOTOS SERIE 20",
    "REGULADOR FLEXFLO 900TE",
  ],

   "HP VALVES": [
    "ISOLATION VALVES",
    "STEAM CONDITIONING VALVES",
    "CONTROL VALVES",
  ],

    ROTORK: [
    "ELECTRIC ACTUATORS AND CONTROL SYSTEMS",
    "NETWORK CONTROL SYSTEMS",
    "VALVE GEAR OPERATORS AND ACCESSORIES",
    "FLUID POWER ACTUATORS AND CONTROL SYSTEMS",
    "INSTRUMENTATION AND CONTROL",
  ],

     "NUOVO PIGNONE VALVES": [
    "INFORMACION GENERAL",
    
  ],
  
};

const brands = Object.keys(productsByBrand);

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedBrand, setSelectedBrand] = useState("ASHCROFT");

  return (
    <main className="min-h-screen bg-white text-slate-900">

      {/* ========================================================= */}
      {/* TOP BAR */}
      {/* ========================================================= */}

      <div className="hidden bg-slate-950 text-white md:block">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-sm">

          <div className="flex gap-8">

            <span>
              📍 Villahermosa, Tabasco
            </span>

            <span>
              ✉ contacto@orsupply.com
            </span>

          </div>

          

        </div>

      </div>


      {/* ========================================================= */}
      {/* HEADER */}
      {/* ========================================================= */}

      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">

        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

          {/* LOGO */}

          <a
            href="#inicio"
            className="flex items-center"
          >

            <img
              src="/orsupply-logo.png"
              alt="Orsupply"
              className="h-16 w-auto object-contain"
            />

          </a>


          {/* ===================================================== */}
          {/* DESKTOP MENU */}
          {/* ===================================================== */}

          <nav className="hidden items-center gap-8 lg:flex">

            {/* INICIO */}

            <a
              href="/#inicio"
              className="font-semibold transition hover:text-blue-600"
            >
              INICIO
            </a>


            {/* NOSOTROS */}

            <a
              href="/#nosotros"
              className="font-semibold transition hover:text-blue-600"
            >
              NOSOTROS
            </a>


            {/* ================================================= */}
            {/* PRODUCTOS */}
            {/* ================================================= */}

            <div className="group relative">

              <button
                type="button"
                className="
                  flex
                  items-center
                  gap-2
                  font-semibold
                  transition
                  hover:text-blue-600
                "
              >

                PRODUCTOS

                <span className="text-xs">
                  ▼
                </span>

              </button>


              {/* MEGA MENU */}

              <div
                className="
                  invisible
                  absolute
                  left-1/2
                  top-full
                  w-[720px]
                  -translate-x-1/2
                  translate-y-3
                  overflow-hidden
                  rounded-b-lg
                  border
                  border-slate-200
                  bg-white
                  opacity-0
                  shadow-2xl
                  transition-all
                  duration-200
                  group-hover:visible
                  group-hover:translate-y-0
                  group-hover:opacity-100
                "
              >

                <div className="grid grid-cols-[215px_1fr]">

                  {/* =========================================== */}
                  {/* LEFT - BRANDS */}
                  {/* =========================================== */}

                  <div className="bg-slate-50 p-4">

                    <p className="px-3 text-xs font-bold uppercase tracking-widest text-blue-500">
                      PRODUCTOS
                    </p>

                    <h3 className="mb-4 px-3 pt-1 text-lg font-bold text-slate-900">
                      Nuestras marcas
                    </h3>


                    <div className="space-y-1">

                      {brands.map((brand) => (

                        <button
                          key={brand}
                          type="button"
                          onMouseEnter={() => setSelectedBrand(brand)}
                          className={`
                            flex
                            w-full
                            items-center
                            justify-between
                            rounded-md
                            px-3
                            py-3
                            text-left
                            text-sm
                            font-semibold
                            transition
                            ${
                              selectedBrand === brand
                                ? "bg-blue-600 text-white"
                                : "text-slate-700 hover:bg-blue-100 hover:text-blue-700"
                            }
                          `}
                        >

                          <span>
                            {brand}
                          </span>

                          <span className="text-base">
                            →
                          </span>

                        </button>

                      ))}

                    </div>

                  </div>


                  {/* =========================================== */}
                  {/* RIGHT - PRODUCTS */}
                  {/* =========================================== */}

                  <div className="bg-white p-7">

                    <p className="text-xs font-bold uppercase tracking-widest text-blue-500">
                      LÍNEA DE PRODUCTOS
                    </p>


                    <h3 className="mt-1 border-b border-slate-200 pb-5 text-xl font-black text-slate-900">
                      {selectedBrand}
                    </h3>


                    <div className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5">

                      {productsByBrand[
                        selectedBrand as keyof typeof productsByBrand
                      ].map((product) => {

                        let href = "#contacto";

                        //ASHCROFT

                        if (selectedBrand === "ASHCROFT") {

                          if (product === "ACCESORIOS") {
                            href = "/productos/ashcroft/accesorios";
                          }

                          if (product === "INSTRUMENTOS") {
                            href = "/productos/ashcroft/instrumentos";
                          }

                          if (product === "INTERRUPTORES") {
                            href = "/productos/ashcroft/interruptores";
                          }

                          if (product === "MANÓMETROS") {
                            href = "/productos/ashcroft/manometros";
                          }

                          if (product === "SELLOS DE DIAFRAGMA") {
                            href = "/productos/ashcroft/sellos-de-diafragma";
                          }

                          if (product === "TEMPERATURA") {
                            href = "/productos/ashcroft/temperatura";
                          }

                          if (product === "TERMOPOZOS") {
                            href = "/productos/ashcroft/termopozos";
                          }
                          if (product === "TRANSDUCTORES Y TRANSMISIONES") {

                           href = "/productos/ashcroft/transductores-y-transmisiones";
                           }

                        }

                        

                        //becker

                        if (selectedBrand === "BECKER"){

                          if (product === "ACTUADORES TIPO PISTON"){
                            href = "/productos/becker/actuadores-tipo-piston";
                          }

                          if (product === "ANTI-SURGE VALVES"){
                           href = "/productos/becker/anti-surge-valves";
                          }

                          if (product === "EMERGENCY SHUTDOWN VALVE"){
                           href = "/productos/becker/emergency-shutdown-valve";
                          }

                           if (product === "PILOTO REGULADOR DE VALVULA"){
                           href = "/productos/becker/piloto-regulador-de-valvula";
                          }

                          if (product === "T-BALL CONTROL VALVES"){
                           href = "/productos/becker/t-ball-control-valves";
                          }

                           if (product === "VALVE POSITIONERS"){
                           href = "/productos/becker/valve-positioners";
                          }

                        }

                         //consolidated

                        if (selectedBrand === "CONSOLIDATED"){

                          if (product === "ASME SECTION I PROTECCION DE CALDERAS"){
                            href = "/productos/consolidated/asme-section-i-proteccion-de-calderas";
                          }

                          if (product === "ASME SECTION VIII RECIPIENTES SUJETOS A PRESION"){
                           href = "/productos/consolidated/asme-section-viii-recipientes-sujetos-a-presion";
                          }

                          if (product === "OPERADAS CON PILOTO"){
                           href = "/productos/consolidated/operadas-con-piloto";
                          }


                        }

                         

                          //masoneilan

                        if (selectedBrand === "MASONEILAN"){

                          if (product === "REDUCTORES DE PRESION"){
                            href = "/productos/masoneilan/reductores-de-presion";
                          }

                          if (product === "TRANSMISOR DE NIVEL"){
                           href = "/productos/masoneilan/transmisor-de-nivel";
                          }

                          if (product === "INSTRUMENTACION"){
                           href = "/productos/masoneilan/instrumentacion";
                          }

                           if (product === "VALVULAS DE CONTROL TIPO GLOBO"){
                           href = "/productos/masoneilan/valvulas-de-control-tipo-globo";
                          }

                           if (product === "VALVULAS DE CONTROL TIPO ROTATORIA"){
                           href = "/productos/masoneilan/valvulas-de-control-tipo-rotatoria";
                          }

                           if (product === "VALVULAS DE USO SEVERO"){
                           href = "/productos/masoneilan/valvulas-de-uso-severo";
                          }


                        }

                           //mooney

                        if (selectedBrand === "MOONEY"){

                          if (product === "PILOTOS SERIE 20"){
                            href = "/productos/mooney/pilotos-serie-20";
                          }

                          if (product === "REGULADOR FLEXFLO 900TE"){
                           href = "/productos/mooney/regulador-flexflo-900te";
                          }

                          if (product === "REGULADOR FLOWMAX"){
                           href = "/productos/mooney/regulador-flow-max";
                          }

                           if (product === "REGULADOR MONEY FLOWGRID"){
                           href = "/productos/mooney/regulador-money-flowgrid";
                          }

                           if (product === "SLAM SHUT REGULADOR"){
                           href = "/productos/mooney/slam-shut-regulador";
                          }


                        }

                            //hp valves

                        if (selectedBrand === "HP VALVES"){

                          if (product === "CONTROL VALVES"){
                            href = "/productos/hp-valves/control-valves";
                          }

                          if (product === "ISOLATION VALVES"){
                           href = "/productos/hp-valves/isolation-valves";
                          }

                          if (product === "STEAM CONDITIONING VALVES"){
                           href = "/productos/hp-valves/steam-conditioning-valves";
                          }

                        }

                           //rotork

                        if (selectedBrand === "ROTORK"){

                          if (product === "ELECTRIC ACTUATORS AND CONTROL SYSTEMS"){
                            href = "/productos/rotork/electric-actuators-and-control-systems";
                          }

                          if (product === "FLUID POWER ACTUATORS AND CONTROL SYSTEMS"){
                           href = "/productos/rotork/fluid-power-actuators-and-control-systems";
                          }

                          if (product === "INSTRUMENTATION AND CONTROL"){
                           href = "/productos/rotork/instrumentation-and-control";
                          }

                           if (product === "NETWORK CONTROL SYSTEMS"){
                           href = "/productos/rotork/network-control-systems";
                          }

                            if (product === "VALVE GEAR OPERATORS AND ACCESSORIES"){
                           href = "/productos/rotork/valve-gear-operators-and-accessories";
                          }

                        }

                              //nuovo pignone valves

                        if (selectedBrand === "NUOVO PIGNONE VALVES"){

                          if (product === "INFORMACION GENERAL"){
                            href = "/productos/nuovo-pignone-valves/informacion-general";
                          }


                        }



                        return (

                          <a
                            key={product}
                            href={href}
                            className="text-sm font-semibold text-slate-600 transition hover:text-blue-600"
                          >

                            {product}

                          </a>

                        );

                      })}

                    </div>

                  </div>

                </div>

              </div>

            </div>


            {/* SERVICIOS */}

            <a
              href="/#servicios"
              className="font-semibold transition hover:text-blue-600"
            >
              SERVICIOS
            </a>


            {/* CLIENTES */}

            <a
              href="/#clientes"
              className="font-semibold transition hover:text-blue-600"
            >
              CLIENTES
            </a>


            {/* CONTACTO */}

            <a
              href="/#contacto"
              className="
                rounded-md
                bg-blue-600
                px-5
                py-3
                font-bold
                text-white
                transition
                hover:bg-blue-700
              "
            >
              CONTACTO
            </a>

          </nav>


          {/* ===================================================== */}
          {/* MOBILE BUTTON */}
          {/* ===================================================== */}

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="
              rounded-md
              border
              border-slate-300
              px-3
              py-2
              lg:hidden
            "
            aria-label="Abrir menú"
          >
            ☰
          </button>

        </div>


        {/* ======================================================= */}
        {/* MOBILE MENU */}
        {/* ======================================================= */}

        {menuOpen && (

          <div className="border-t border-slate-200 bg-white px-6 py-5 lg:hidden">

            <nav className="flex flex-col">

              {/* INICIO */}

              <a
                href="/#inicio"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                INICIO
              </a>


              {/* NOSOTROS */}

              <a
                href="/#nosotros"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                NOSOTROS
              </a>


              {/* ================================================= */}
              {/* MOBILE PRODUCTS */}
              {/* ================================================= */}

              <div className="border-b py-4">

                <div className="mb-3 font-semibold">
                  PRODUCTOS
                </div>


                <div className="ml-3 flex flex-col">

                  {/* =========================================== */}
                  {/* ASHCROFT */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      ASHCROFT
                    </div>


                    {/* ACCESORIOS */}

                    <a
                      href="/productos/ashcroft/accesorios"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ACCESORIOS
                    </a>


                    {/* INSTRUMENTOS */}

                    <a
                      href="/productos/ashcroft/instrumentos"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      INSTRUMENTOS
                    </a>


                    {/* INTERRUPTORES */}

                    <a
                      href="/productos/ashcroft/interruptores"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      INTERRUPTORES
                    </a>


                    {/* MANÓMETROS */}

                    <a
                      href="/productos/ashcroft/manometros"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      MANÓMETROS
                    </a>


                    {/* SELLOS DE DIAFRAGMA */}

                    <a
                      href="/productos/ashcroft/sellos-de-diafragma"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      SELLOS DE DIAFRAGMA
                    </a>


                    {/* TEMPERATURA */}

                    <a
                      href="/productos/ashcroft/temperatura"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      TEMPERATURA
                    </a>


                    {/* TERMOPOZOS */}

                    <a
                      href="/productos/ashcroft/termopozos"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      TERMOPOZOS
                    </a>


                    {/* TRANSDUCTORES */}

                    <a
                      href="/productos/ashcroft/transductores-y-transmisiones"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      TRANSDUCTORES Y TRANSMISIONES
                    </a>

                   

                        {/* =========================================== */}
                  {/* BECKER */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      BECKER
                    </div>


                    {/* ACTUADORES TIPO PISTON */}

                    <a
                      href="/productos/becker/actuadores-tipo-piston"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ACTUADORES TIPO PISTON
                    </a>

                    {/* PILOTO REGULADOR DE VALVULA */}

                    <a
                      href="/productos/becker/piloto-regulador-de-valvula"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      PILOTO REGULADOR DE VALVULA
                    </a>


                    {/* ANTI SURGE VALVES */}

                    <a
                      href="/productos/becker/anti-surge-valves"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ANTI-SURGE VALVES
                    </a>

                      {/* EMERGENCY SHUTDOWN VALVE */}

                    <a
                      href="/productos/becker/emergency-shutdown-valve"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      EMERGENCY SHUTDOWN VALVE
                    </a>

                     {/* T-BALL CONTROL VALVES */}

                    <a
                      href="/productos/becker/t-ball-control-valves"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      T-BALL CONTROL VALVES
                    </a>

                     {/* VALVE POSITIONERS */}

                    <a
                      href="/productos/becker/valve-positioners"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      VALVE POSITIONERS
                    </a>
                    </div>

                         {/* =========================================== */}
                  {/* CONSOLIDATED */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      CONSOLIDATED
                    </div>


                    {/* ASME SECTION I PROTECCION DE CALDERAS */}

                    <a
                      href="/productos/consolidated/asme-section-i-proteccion-de-calderas"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ASME SECTION I PROTECCION DE CALDERAS
                    </a>


                    {/* ASME SECTION VIII RECIPIENTES SUJETOS A PRESION */}

                    <a
                      href="/productos/consolidated/asme-section-viii-recipientes-sujetos-a-presion"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ASME SECTION VIII RECIPIENTES SUJETOS A PRESION
                    </a>

                      {/* OPERADAS CON PILOTO */}

                    <a
                      href="/productos/consolidated/operadas-con-piloto"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      OPERADAS CON PILOTO
                    </a>
                    </div>

                              

                                      {/* =========================================== */}
                  {/* MASONEILAN */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      MASONEILAN
                    </div>


                    {/* REDUCTORES DE PRESION */}

                    <a
                      href="/productos/masoneilan/reductores-de-presion"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      REDUCTORES DE PRESION
                    </a>


                    {/* TRANSMISOR DE NIVEL */}

                    <a
                      href="/productos/masoneilan/transmisor-de-nivel"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      TRANSMISOR DE NIVEL
                    </a>

                      {/* INSTRUMENTACION */}

                    <a
                      href="/productos/masoneilan/instrumentacion"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      INSTRUMENTACION
                    </a>

                     {/* VALVULAS DE CONTROL TIPO GLOBO */}

                    <a
                      href="/productos/masoneilan/valvulas-de-control-tipo-globo"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      VALVULAS DE CONTROL TIPO GLOBO
                    </a>

                     {/* VALVULAS DE CONTROL TIPO ROTATORIA */}

                    <a
                      href="/productos/masoneilan/valvulas-de-control-tipo-rotatoria"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      VALVULAS DE CONTROL TIPO ROTATORIA
                    </a>

                      {/* VALVULAS DE USO SEVERO */}

                    <a
                      href="/productos/masoneilan/valvulas-de-uso-severo"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      VALVULAS DE USO SEVERO
                    </a>
                    </div>

                                         {/* =========================================== */}
                  {/* MOONEY */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      MOONEY
                    </div>


                    {/* PILOTOS SERIE 20 */}

                    <a
                      href="/productos/mooney/pilotos-serie-20"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      PILOTOS SERIE 20
                    </a>


                    {/* REGULADOR FLEXFLO 900TE */}

                    <a
                      href="/productos/mooney/regulador-flexflo-900te"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      REGULADOR FLEXFLO 900TE
                    </a>

                      {/* REGULADOR FLOW MAX */}

                    <a
                      href="/productos/mooney/regulador-flow-max"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      REGULADOR FLOW MAX
                    </a>

                     {/* REGULADOR MONEY FLOWGRID */}

                    <a
                      href="/productos/mooney/regulador-money-flowgrid"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      REGULADOR MONEY FLOWGRID
                    </a>

                     {/* SLAM SHUT REGULADOR */}

                    <a
                      href="/productos/mooney/slam-shut-regulador"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      SLAM SHUT REGULADOR
                    </a>

                    
                                         {/* =========================================== */}
                  {/* HP VALVES */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      HP VALVES
                    </div>


                    {/* CONTROL VALVES */}

                    <a
                      href="/productos/hp-valves/control-valves"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      CONTROL VALVES
                    </a>


                    {/* ISOLATION VALVES */}

                    <a
                      href="/productos/hp-valves/isolation-valves"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ISOLATION VALVES
                    </a>

                      {/* STEAM CONDITIONING VALVES */}

                    <a
                      href="/productos/hp-valves/steam-conditioning-valves"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      STEAM CONDITIONING VALVES
                    </a>
                    </div>

                     {/* =========================================== */}
                  {/* ROTORK */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      ROTORK
                    </div>


                    {/* ELECTRIC ACTUATORS AND CONTROL SYSTEMS */}

                    <a
                      href="/productos/rotork/electric-actuators-and-control-systems"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      ELECTRIC ACTUATORS AND CONTROL SYSTEMS
                    </a>


                    {/* FLUID POWER ACTUATORS AND CONTROL SYSTEMS */}

                    <a
                      href="/productos/rotork/fluid-power-actuators-and-control-systems"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      FLUID POWER ACTUATORS AND CONTROL SYSTEMS
                    </a>

                      {/* INSTRUMENTATION AND CONTROL */}

                    <a
                      href="/productos/rotork/instrumentation-and-control"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      INSTRUMENTATION AND CONTROL
                    </a>

                      {/* NETWORK CONTROL SYSTEMS */}

                    <a
                      href="/productos/rotork/network-control-systems"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      NETWORK CONTROL SYSTEMS
                    </a>

                      {/* VALVE GEAR OPERATORS AND ACCESSORIES */}

                    <a
                      href="/productos/rotork/valve-gear-operators-and-accesories"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      VALVE GEAR OPERATORS AND ACCESORIES
                    </a>
                    </div>


                     {/* =========================================== */}
                  {/* NUOVO PIGNONE VALVES */}
                  {/* =========================================== */}

                  <div className="mb-3">

                    <div className="px-4 py-2 text-sm font-bold text-blue-600">
                      NUOVO PIGNONE VALVES
                    </div>


                    {/* INFORMACION GENERAL */}

                    <a
                      href="/productos/nuovo-pignone-valves/informacion-general"
                      onClick={() => setMenuOpen(false)}
                      className="
                        block
                        border-l-2
                        border-slate-200
                        px-6
                        py-3
                        text-sm
                        text-slate-600
                        transition
                        hover:border-blue-600
                        hover:text-blue-600
                      "
                    >
                      INFORMACION GENERAL
                    </a>
                    </div>




                     
                    
                  </div>
                  </div>


                  {/* =========================================== */}
                  {/* RESTO DE MARCAS */}
                  {/* =========================================== */}

                  {brands
                    .filter((brand) => brand !== "ASHCROFT")
                    .map((brand) => (

                      <a
                        key={brand}
                        href="#productos"
                        onClick={() => setMenuOpen(false)}
                        className="
                          border-l-2
                          border-slate-200
                          px-4
                          py-3
                          text-sm
                          font-semibold
                          text-slate-600
                          transition
                          hover:border-blue-600
                          hover:text-blue-600
                        "
                      >
                        {brand}
                      </a>

                    ))}

                </div>

              </div>


              {/* SERVICIOS */}

              <a
                href="/#servicios"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                SERVICIOS
              </a>


              {/* CLIENTES */}

              <a
                href="/#clientes"
                onClick={() => setMenuOpen(false)}
                className="border-b py-4 font-semibold"
              >
                CLIENTES
              </a>


              {/* CONTACTO */}

              <a
                href="/#contacto"
                onClick={() => setMenuOpen(false)}
                className="
                  mt-4
                  rounded-md
                  bg-blue-600
                  px-5
                  py-3
                  text-center
                  font-bold
                  text-white
                "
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
            CONSOLIDATED
          </p>

          <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
            ASME section I proteccion de calderas
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
           Válvulas de seguridad Consolidated® diseñadas para proteger calderas de vapor 
           contra sobrepresiones, ofreciendo una descarga confiable, respuesta precisa y 
           operación segura en aplicaciones industriales.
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
    src="/consolidated/cn-sv-1511-side-520x390-121018.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 1511 Safety Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
             Las válvulas de seguridad de la serie Consolidated 1511 están diseñadas con un cuerpo 
             de hierro fundido y componentes internos de latón, con rangos de presión de entrada que 
             abarcan desde la clase ASME 125 hasta la clase ASME 250. La serie Consolidated 1511 ofrece 
             un diseño de alto rendimiento, de eficacia comprobada, para calderas de calefacción por vapor 
             de baja presión. El diseño cuenta con aprobación para su uso en los Estados Unidos.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-1511-TS-20206E-0322-English.pdf"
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
    src="/consolidated/cn-sv-1541-side-520x390.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 1541/1543 Safety Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
             Las válvulas de seguridad Consolidated, modelos 1541 y 1543, están configuradas 
             para vapor y otros fluidos compresibles. Su uso se limita a fluidos no tóxicos, 
             no inflamables y no corrosivos. Se emplean principalmente en plantas farmacéuticas y de procesos.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-1541-1543-TS-20197F-0126-English.pdf"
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
    src="/consolidated/cn-sv-1700-side-520x390.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 1700 Maxiflow™ Safety Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
            Las válvulas de seguridad Maxiflow de la serie 1700 de Consolidated se utilizan ampliamente 
            en calderas de tipo tambor (subcríticas) y en calderas de paso único (supercríticas). Cuentan 
            con rangos de presión de entrada que abarcan desde la clase ASME 600 hasta la clase ASME 4500.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-1700-TS-31546H-0923-English.pdf"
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
    src="/consolidated/cn-sv-1811-side-520x390.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 1811 Safety Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
            Las válvulas de seguridad de la serie 1811 de Consolidated están diseñadas 
            con niveles de presión de entrada que abarcan desde la clase ASME 300 hasta 
            la clase ASME 600. El diseño cuenta con la aprobación de la Guardia Costera 
            de los EE. UU. para su uso en calderas de potencia y otras aplicaciones marítimas.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-1811-TS-20248F-0725-English.pdf"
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
    src="/consolidated/cn-sv-1900p-side-520x390.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Consolidated Type 1900/P Safety Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
            Las válvulas de seguridad de la serie Consolidated 1900/P están diseñadas exclusivamente 
            para aplicaciones en economizadores de vapor (conforme a la sección I del código ASME) y 
            para servicios con vapores orgánicos. Presente de forma estándar en los tres tipos, el diseño 
            de asiento «Thermodisc» de estas válvulas proporciona un alto grado de estanqueidad en aplicaciones 
            con vapor o fluidos orgánicos.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-1900P-TS-20244G-0124-English.pdf"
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
      {/* PRODUCT 6 */}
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
    src="/consolidated/cn-sv-2700-side-520x390.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 2700 Safety Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
            Las válvulas de seguridad de la serie Consolidated 2700 están diseñadas para cumplir 
            con los requisitos de los mercados de cogeneración y de valorización energética de 
            residuos. Cuentan con clasificaciones de presión de entrada que van desde la clase 
            ASME 300 hasta la clase ASME 1500.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-2700-TS-20249H-0726-English.pdf"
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
      {/* PRODUCT 7 */}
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
    src="/consolidated/520x390 M6_GA-79343_S98_V-1_No-Logo copy.jpg"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 3500 Electromatic™ Ball Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
            La válvula de seguridad de accionamiento motorizado (EBV) de la serie 3500 de Consolidated 
            es una válvula diseñada para prevenir la sobrepresión en sistemas de calderas, liberando el 
            exceso de presión cuando esta supera el valor de consigna. El valor de consigna de la EBV se 
            ajusta por debajo del de las válvulas de seguridad accionadas por resorte; la válvula se abre 
            automáticamente para permitir el flujo del fluido —reduciendo así la presión— y vuelve a cerrarse 
            una vez que la presión del sistema retorna a un nivel aceptable.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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

            
<details className="relative">

  <summary
    className="
      list-none
      cursor-pointer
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
    VER FICHAS TÉCNICAS ▼
  </summary>

  <div
    className="
      absolute
      left-0
      top-full
      z-50
      mt-2
      w-80
      overflow-hidden
      rounded-lg
      border
      border-slate-200
      bg-white
      shadow-xl
    "
  >

    <a
      href="/consolidated/BHCN-3500-123-EBV-TS-20253E-0222-English.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block px-5 py-4 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
    >
      Consolidated 3500-1/2/3 EBV Tech Spec
    </a>

    <a
      href="/consolidated/BHCN-3500-5-EBV-TS-32632G-1225-English.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block border-t border-slate-100 px-5 py-4 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
    >
      Consolidated 3500-5 EBV Tech Spec
    </a>

    <a
      href="/consolidated/BHCN-3500-6-EBV-TS-34742B-0726-English.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block border-t border-slate-100 px-5 py-4 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
    >
      Consolidated 3500-6 EBV Tech Spec
    </a>

  </div>

</details>


              </div>

            </div>

          </div>

        </div>

      </section>

           {/* ====================================================== */}
      {/* PRODUCT 8 */}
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
    src="/consolidated/cn-3700-main-steam-520-390-092018.png"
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
                CONSOLIDATED®
              </p>

              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Type 3700 Main Steam Maxiflow™ Safety valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
            Las válvulas de seguridad Consolidated serie 3700 Maxiflow de Baker Hughes 
            son válvulas de seguridad accionadas por resorte destinadas a servicios de vapor. 
            Las válvulas de seguridad de la serie 3700 se suministran conforme a los requisitos 
            del Código ASME, sección III, división 1, clases 1 y 2, en lo relativo a materiales, 
            diseño, fabricación, inspecciones, pruebas de presión y protección contra sobrepresión.
              </p>


              {/* ACTIONS */}

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">

                {/* COTIZACIÓN */}

                <a
                  href="/#contacto"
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
                  href="/consolidated/BHCN-3707S-IOM-32970A-X-0122-English.pdf"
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
            href="/#productos"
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
                  href="/#nosotros"
                  className="hover:text-white transition"
                >
                  Nosotros
                </a>

                <a
                  href="/#productos"
                  className="hover:text-white transition"
                >
                  Productos
                </a>

                <a
                  href="/#servicios"
                  className="hover:text-white transition"
                >
                  Servicios
                </a>

                <a
                  href="/#clientes"
                  className="hover:text-white transition"
                >
                  Clientes
                </a>

                <a
                  href="/#contacto"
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