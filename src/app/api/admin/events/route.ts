import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { slugify } from "@/utils/slugify";

// GET: List events with search and status filtering
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const q = searchParams.get("q");

    const where: any = {};
    if (status && status !== "all") {
      where.status = status;
    }
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { desc: { contains: q, mode: "insensitive" } },
        { location: { contains: q, mode: "insensitive" } },
      ];
    }

    const events = await prisma.event.findMany({
      where,
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ success: true, data: events });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch events" },
      { status: 500 }
    );
  }
}

// POST: Create a new event
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();

    const { title, desc, date, startDate, endDate, time, location, image, status, highlights, registrationForm } = body;

    // Validation
    if (!title || !desc || !date || !startDate || !endDate || !time || !location || !image || !status) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (title, desc, date, startDate, endDate, time, location, image, status)." },
        { status: 400 }
      );
    }

    if (status !== "upcoming" && status !== "past") {
      return NextResponse.json(
        { success: false, error: "Status must be either 'upcoming' or 'past'." },
        { status: 400 }
      );
    }

    // Auto-generate numeric ID
    const lastEvent = await prisma.event.findFirst({
      orderBy: { id: "desc" },
    });
    const nextId = lastEvent ? lastEvent.id + 1 : 1;

    // Generate unique slug
    let generatedSlug = slugify(title);
    let slugExists = await prisma.event.findFirst({
      where: { slug: generatedSlug },
    });
    let counter = 1;
    while (slugExists) {
      generatedSlug = `${slugify(title)}-${counter}`;
      slugExists = await prisma.event.findFirst({
        where: { slug: generatedSlug },
      });
      counter++;
    }

    const newEvent = await prisma.event.create({
      data: {
        id: nextId,
        slug: generatedSlug,
        title,
        desc,
        date,
        startDate,
        endDate,
        time,
        location,
        image,
        status,
        highlights: highlights || [],
        registrationForm: registrationForm || [],
      },
    });

    return NextResponse.json({ success: true, data: newEvent });
  } catch (error: any) {
    console.error("Failed to create event:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create event" },
      { status: 500 }
    );
  }
}
