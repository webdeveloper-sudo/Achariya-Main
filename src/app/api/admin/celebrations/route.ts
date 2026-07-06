import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { slugify } from "@/utils/slugify";

// GET: List celebrations with optional search query
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    const where: any = {};
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { desc: { contains: q, mode: "insensitive" } },
        { inDepthDesc: { contains: q, mode: "insensitive" } },
      ];
    }

    const fests = await prisma.celebration.findMany({
      where,
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ success: true, data: fests });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch celebrations" },
      { status: 500 }
    );
  }
}

// POST: Create a new celebration
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();

    const {
      title,
      desc,
      inDepthDesc,
      date,
      highlights,
      image,
      iconName,
      gallery,
    } = body;

    // Validation
    if (!title || !desc || !inDepthDesc || !date || !image) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (title, desc, inDepthDesc, date, image)." },
        { status: 400 }
      );
    }

    // Auto-generate numeric ID
    const lastFest = await prisma.celebration.findFirst({
      orderBy: { id: "desc" },
    });
    const nextId = lastFest ? lastFest.id + 1 : 1;

    // Generate unique slug
    let generatedSlug = slugify(title);
    let slugExists = await prisma.celebration.findUnique({
      where: { slug: generatedSlug },
    });
    let counter = 1;
    while (slugExists) {
      generatedSlug = `${slugify(title)}-${counter}`;
      slugExists = await prisma.celebration.findUnique({
        where: { slug: generatedSlug },
      });
      counter++;
    }

    const newFest = await prisma.celebration.create({
      data: {
        id: nextId,
        slug: generatedSlug,
        title,
        desc,
        inDepthDesc,
        date,
        highlights: highlights || [],
        image,
        iconName: iconName || "Sparkles",
        gallery: gallery || [],
      },
    });

    return NextResponse.json({ success: true, data: newFest });
  } catch (error: any) {
    console.error("Failed to create celebration:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create celebration fest" },
      { status: 500 }
    );
  }
}
