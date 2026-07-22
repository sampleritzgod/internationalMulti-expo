import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendContactEmail } from "@/lib/resend";
import { contactSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const message = await prisma.contact.create({
      data: {
        name: data.name,
        company: data.company || null,
        email: data.email,
        phone: data.phone,
        message: data.message,
      },
    });

    // Send notification email (non-blocking failure for DB success)
    try {
      if (process.env.RESEND_API_KEY) {
        await sendContactEmail(data);
      }
    } catch (emailError) {
      console.error("Resend contact email failed:", emailError);
    }

    return NextResponse.json({ success: true, id: message.id }, { status: 201 });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Unable to send message. Please try again later." },
      { status: 500 }
    );
  }
}
