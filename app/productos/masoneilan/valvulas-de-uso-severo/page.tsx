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
            MASONEILAN
          </p>

          <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
            Valvulas de uso severo
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">
          Válvulas Masoneilan® diseñadas para operar en condiciones extremas de presión y flujo, 
          ofreciendo un control preciso, reducción de cavitación y ruido, y alta confiabilidad en procesos industriales exigentes.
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
    src="/masoneilan/severe-service-valves-mn-49000-lincolnlog-520x390-wht.png"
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
              Válvula anticavitación de bajo ruido Masoneilan Serie 49000 V-LOG™
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
           La válvula de alta caída de presión V-LOG de la serie 49000 cuenta con un cuerpo ampliado para 
           acomodar la expansión del gas y hasta 36 etapas de reducción de presión mediante un diseño de obturador 
           de discos apilados. Ofrece soluciones optimizadas para aplicaciones de servicio severo con alta caída de 
           presión y condiciones de fluido potencialmente dañinas, como ruido o cavitación. Construida en torno al obturador 
           de gestión de energía V-LOG de Masoneilan, la serie 49000 es capaz de manejar una amplia gama de fluidos líquidos 
           y gaseosos en diversas industrias de procesos.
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
                  href="/masoneilan/BHMN-49000-IOM-31222D-X-0121-English.pdf"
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
    src="/masoneilan/severe-service-valves-mn-71000-angle-520x390-wht.png"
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
              Válvula Visbreaker Masoneilan Serie 71000
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
           Las válvulas de control de un solo puerto y guía superior reforzada de la serie Masoneilan 
           71000 están diseñadas con una versatilidad incorporada que las hace idóneas para manejar una amplia 
           variedad de aplicaciones de procesos de servicio pesado, como unidades de refinación de petróleo crudo y gasificadoras.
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
                  href="/masoneilan/BHMN-71000-TS-33423A-0723-English.pdf"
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
    src="/masoneilan/severe-service-valves-mn-72000-angle-520x390-wht.png"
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
              Válvula de gran caudal y reducción de ruido Masoneilan Serie 72000
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
           La serie Masoneilan 72000 es una válvula angular fabricada para un control preciso de la capacidad, 
           a la vez que reduce eficazmente el ruido y las velocidades de salida mediante el uso de jaulas simples 
           o múltiples en aplicaciones de gas de descarga de alta capacidad y alta presión.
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
                  href="/masoneilan/BHMN-72000-TS-20214A-0820-English.pdf"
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
    src="/masoneilan/severe-service-valves-mn-73000-sweep-angle-520x390-wht.png"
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
              Masoneilan 73000 Series Sweep Angle Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
           La válvula de control de la serie 73000 puede regular flujos altamente erosivos, 
           flujos con formación de vapor (flashing) y flujos bifásicos.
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
                  href="/masoneilan/BHMN-73000-IOM-32034A-X-0820-English.pdf"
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
    src="/masoneilan/severe-service-valves-mn-74000-520x390-wht.png"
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
              Válvula de proceso para aceite pesado Masoneilan Serie 74000
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
           La válvula básica de la serie 74000 se caracteriza por un obturador de una sola etapa, 
           alojado en un cuerpo de válvula de ángulo, y una geometría de flujo relativamente simple, 
           tanto en el cuerpo como en el obturador. Esta simplicidad en la trayectoria del flujo ha 
           demostrado su eficacia en aplicaciones específicas para crudo pesado, donde los chorros 
           erosivos de alta velocidad destruyen obturadores de válvula más complejos.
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
                  href="/masoneilan/BHMN-74000-TS-34545D-0724-web.pdf"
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
    src="/masoneilan/mn-severeservice-77000-520x390-091818.png"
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
              Válvula de alta presión multietapa serie Masoneilan 77000
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
          La válvula de control de área expandible multietapa de la serie 77000 
          está diseñada principalmente para aplicaciones con fluidos compresibles a alta
           presión o bifásicos. Controla eficazmente la erosión, la vibración y el ruido 
           intenso, lo que la convierte en una solución ideal para servicios de líquidos de 
           hidrocarburos de alta presión, alta temperatura y vaporización instantánea. Las 
           aplicaciones típicas de este diseño abarcan desde el control de separadores de alta 
           presión en aplicaciones de hidroprocesamiento hasta el control de cabezales de pozos de 
           gas en válvulas de estrangulación marinas, así como una solución fiable para la reducción de gas 
           a alta presión con residuos arrastrados.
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
                  href="/masoneilan/BHMN-77000-77003-TS-20210E-1025-English.pdf"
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
    items-centerx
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
    src="/masoneilan/severe-service-valves-mn-lincolnlog-520x390-wht.png"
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
             Masoneilan 78400 / 18400 Series LincolnLog™ Anti Cavitation Valve
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
          El diseño «LincolnLog» de flujo axial emplea un recorrido sinuoso para distribuir la caída de presión 
          a lo largo del eje del obturador. Las etapas axiales realizan la regulación de forma simultánea a medida 
          que el obturador se desplaza, manteniendo las proporciones entre etapas en cualquier posición de apertura. 
          Se controlan tanto la velocidad como la caída de presión, lo que elimina la cavitación y los daños resultantes 
          en los componentes internos de la válvula. Esta válvula resulta altamente eficaz en aplicaciones de recirculación 
          de bombas y reducción de presión en líquidos, incluidas aquellas presentes en procesos de hidrotratamiento.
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
      href="/masoneilan/BHMN-18X00-78X00-TS-19511M-1126-English.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block px-5 py-4 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
    >
      
    

Masoneilan 78400/18400 LincolnLog Tech Spec (English)
    </a>

    <a
      href="/masoneilan/BHMN-78400-API6A-FS-34699C-0824-English.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block border-t border-slate-100 px-5 py-4 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
    >
   

Masoneilan 78400/18400 API 6A Fact Sheet (English)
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
    src="/masoneilan/mn-37002-minitork-butterfly-side-520x390_0.png"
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
             Válvulas de control de mariposa Minitork* II serie 37002
              </h2>

              <div className="mt-6 h-1 w-16 bg-blue-600" />


              <p className="mt-8 text-lg leading-8 text-slate-600">
          La MiniTork® II es una válvula de mariposa de control de estrangulación automática de servicio 
          pesado que proporciona un rendimiento superior al incorporar las siguientes características: par dinámico bajo, 
          flujo bidireccional, operación sin deflexión ni juego, posicionadores de montaje directo, sistema de triple rodamiento, 
          indicador de posición de la válvula, tapa de extensión fundida integralmente y actuador de diafragma de resorte.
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
                  href="/masoneilan/BHMN-37002-TS-20236D-0422-English.pdf"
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