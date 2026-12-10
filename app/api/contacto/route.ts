
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";



export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      nombre,
      email,
      telefono,
      ciudad,
      empresa,
      mensaje,
      turnstileToken,
    } = body;

    // Validar campos obligatorios
    if (
      typeof nombre !== "string" ||
      typeof email !== "string" ||
      typeof telefono !== "string" ||
      typeof ciudad !== "string" ||
      typeof mensaje !== "string" ||
      !nombre.trim() ||
      !email.trim() ||
      !telefono.trim() ||
      !ciudad.trim() ||
      !mensaje.trim() ||
      typeof turnstileToken !== "string" ||
      !turnstileToken
    ) {
      return NextResponse.json(
        { error: "Completa todos los campos obligatorios y el CAPTCHA." },
        { status: 400 }
      );
    }

    // Limitar el tamaño de los datos
    if (
      nombre.length > 120 ||
      email.length > 254 ||
      telefono.length > 40 ||
      ciudad.length > 120 ||
      empresa?.length > 150 ||
      mensaje.length > 5000
    ) {
      return NextResponse.json(
        { error: "Uno o más campos exceden la longitud permitida." },
        { status: 400 }
      );
    }

    const secretKey = process.env.TURNSTILE_SECRET_KEY;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!secretKey || !supabaseUrl || !supabaseKey) {
      console.error("Faltan variables de entorno del servidor.");
      return NextResponse.json(
        { error: "Error de configuración del servidor." },
        { status: 500 }
      );
    }

    // Verificar el CAPTCHA con Cloudflare
    const verificationBody = new URLSearchParams({
      secret: secretKey,
      response: turnstileToken,
    });

    const verificationResponse = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: verificationBody,
      }
    );

    const verification = await verificationResponse.json();

    if (
      !verification.success ||
      !["orsupply.com.mx", "www.orsupply.com.mx", "localhost"].includes(
        verification.hostname
      )
    ) {
      return NextResponse.json(
        { error: "No se pudo validar el CAPTCHA. Inténtalo nuevamente." },
        { status: 400 }
      );
    }

    // Guardar el mensaje únicamente después de validar el CAPTCHA
    const supabase = createClient(supabaseUrl, supabaseKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    });

    const { error } = await supabase
      .from("contact_messages")
      .insert({
        nombre: nombre.trim(),
        email: email.trim(),
        telefono: telefono.trim(),
        ciudad: ciudad.trim(),
        empresa: typeof empresa === "string" ? empresa.trim() : "",
        mensaje: mensaje.trim(),
      });

    if (error) {
      console.error("Error al guardar mensaje:", error);
      return NextResponse.json(
        { error: "No fue posible guardar tu mensaje." },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error en endpoint de contacto:", error);

    return NextResponse.json(
      { error: "Ocurrió un error al procesar tu solicitud." },
      { status: 500 }
    );
  }
}
