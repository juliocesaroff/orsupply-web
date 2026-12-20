
import { NextResponse } from "next/server";
import { Resend } from "resend";

// Evita que el contenido del formulario pueda insertar HTML en el correo.
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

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

    // Validar formato básico del correo
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      return NextResponse.json(
        { error: "Ingresa un correo electrónico válido." },
        { status: 400 }
      );
    }

    // Limitar el tamaño de los datos
    if (
      nombre.length > 120 ||
      email.length > 254 ||
      telefono.length > 40 ||
      ciudad.length > 120 ||
      (typeof empresa === "string" && empresa.length > 150) ||
      mensaje.length > 5000
    ) {
      return NextResponse.json(
        { error: "Uno o más campos exceden la longitud permitida." },
        { status: 400 }
      );
    }

    const secretKey = process.env.TURNSTILE_SECRET_KEY;
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!secretKey || !resendApiKey) {
      console.error("Faltan variables de entorno del servidor.");

      return NextResponse.json(
        { error: "Error de configuración del servidor." },
        { status: 500 }
      );
    }

    // Verificar CAPTCHA con Cloudflare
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

    if (!verificationResponse.ok) {
      console.error("No fue posible verificar Turnstile.");

      return NextResponse.json(
        { error: "No fue posible validar el CAPTCHA. Inténtalo nuevamente." },
        { status: 502 }
      );
    }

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

    // Preparar los datos del formulario
    const datosContacto = {
      nombre: nombre.trim(),
      email: email.trim(),
      telefono: telefono.trim(),
      ciudad: ciudad.trim(),
      empresa: typeof empresa === "string" ? empresa.trim() : "",
      mensaje: mensaje.trim(),
    };

    // Escapar contenido para el correo
    const nombreSeguro = escapeHtml(datosContacto.nombre);
    const emailSeguro = escapeHtml(datosContacto.email);
    const telefonoSeguro = escapeHtml(datosContacto.telefono);
    const ciudadSegura = escapeHtml(datosContacto.ciudad);
    const empresaSegura = escapeHtml(
      datosContacto.empresa || "No especificada"
    );
    const mensajeSeguro = escapeHtml(datosContacto.mensaje).replace(
      /\n/g,
      "<br>"
    );

    // Enviar directamente el formulario mediante Resend
    const resend = new Resend(resendApiKey);

    const { error: emailError } = await resend.emails.send({
      from: "ORSUPPLY Contacto <formularios@envios.orsupply.com.mx>",
      to: ["contacto@orsupply.com.mx"],
      replyTo: datosContacto.email,
      subject: "Nueva solicitud de contacto - ORSUPPLY",
      html: `
        <div style="font-family: Arial, sans-serif; color: #222; max-width: 600px; margin: auto;">
          <h2 style="color: #1d3557;">Nueva solicitud de contacto</h2>
          <p>Se ha recibido un nuevo mensaje desde el sitio web de ORSUPPLY.</p>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Nombre:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${nombreSeguro}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Correo:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${emailSeguro}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Teléfono:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${telefonoSeguro}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Ciudad:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${ciudadSegura}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><strong>Empresa:</strong></td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${empresaSegura}</td>
            </tr>
          </table>

          <h3>Mensaje:</h3>
          <p style="background: #f5f5f5; padding: 15px; border-radius: 5px;">${mensajeSeguro}</p>

          <p style="font-size: 12px; color: #777;">
            Mensaje recibido desde el formulario de contacto de ORSUPPLY.
          </p>
        </div>
      `,
    });

    if (emailError) {
      console.error("Error al enviar notificación con Resend:", emailError);

      return NextResponse.json(
        { error: "No fue posible enviar tu mensaje. Inténtalo nuevamente." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error("Error en endpoint de contacto:", error);

    return NextResponse.json(
      { error: "Ocurrió un error al procesar tu solicitud." },
      { status: 500 }
    );
  }
}
