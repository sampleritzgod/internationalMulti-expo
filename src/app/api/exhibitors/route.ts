import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendExhibitorNotification } from "@/lib/resend";
import { exhibitorSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = exhibitorSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const data = parsed.data;

    const exhibitor = await prisma.exhibitor.create({
      data: {
        company: data.company,
        owner: data.owner,
        email: data.email,
        phone: data.phone,
        industry: data.industry,
        stallType: data.stallType,
      },
    });

    try {
      if (process.env.RESEND_API_KEY) {
        await sendExhibitorNotification(data);
      }
    } catch (emailError) {
      console.error("Resend exhibitor email failed:", emailError);
    }

    return NextResponse.json({ success: true, id: exhibitor.id }, { status: 201 });
  } catch (error) {
    console.error("Exhibitor API error:", error);
    return NextResponse.json(
      { error: "Unable to submit registration. Please try again later." },
      { status: 500 }
    );
  }
}
