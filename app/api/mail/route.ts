// app/api/mail/route.ts
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { text, html } = body;

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      // host: "mail.creare-consulting.com",
      port: 587,
      secure: false,
      auth: {
        user: "Junaid.khantastic@gmail.com",
        pass: "qjrf urjy urha addt",
        // user: "info@creare-consulting.com",
        // pass: "swuRWP06!S%e",
      },
      tls: {
        rejectUnauthorized: false, // Allow self-signed certificates
      },
      // secure: false, // Use TLS
      // auth: {
      //   user: "
    });

    // const mailOptions = {
    //   from: "Junaid.khantastic@gmail.com",
    //   to: "info@creare-consulting.com",
    //   subject: "Creare",
    //   text,
    //   html,
    // };

    // const mailOptions = {
    //   from: "junaid.khantastic@gmail.com",
    //   to: "info@creare-consulting.com",
    //   subject: "Creare",
    //   text: text || "Plain text fallback",
    //   html: html || "<p>This is a test HTML message.</p>",
    // };

    const mailOptions = {
      from: "Junaid.khantastic@gmail.com", // ✅ Match sender with auth.user
      // from:"fizza.ali@creare-consulting.com",
      // to: "info@creare-consulting.com", // Or any recipient
      to:"fizza.ali@creare-consulting.com",
      subject: "Creare",
      text: text || "Plain text fallback",
      html: html || "<p>This is a test HTML message.</p>",
    };

    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Failed to send email:", error);
    return NextResponse.json(
      { error: "Failed to send email" },
      { status: 500 }
    );
  }
}
