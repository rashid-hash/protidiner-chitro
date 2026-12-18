import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { generatePhotocardBuffer } from "@/lib/photocardGenerator";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";
export const maxDuration = 30;

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const latest = await prisma.article.findFirst({
      orderBy: { createdAt: "desc" },
      select: {
        title: true,
        category: true,
        image: true,
        createdAt: true,
      },
    });

    const buffer = await generatePhotocardBuffer({
      title:
        latest?.title ||
        "প্রতিদিনের চিত্র: স্বয়ংক্রিয় নিউজ ফটোকার্ড সিস্টেম সফলভাবে চালু হয়েছে",
      category: latest?.category || "জাতীয়",
      image:
        latest?.image ||
        "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1200&q=80",
      date: latest?.createdAt || new Date(),
    });

    return new NextResponse(new Uint8Array(buffer), {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "ফটোকার্ড তৈরি করতে সমস্যা হয়েছে।",
      },
      { status: 500 }
    );
  }
}