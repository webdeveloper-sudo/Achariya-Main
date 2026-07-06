import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { slugify } from "@/utils/slugify";

async function findEvent(id: string) {
  const numericId = parseInt(id, 10);
  if (!isNaN(numericId)) {
    return await prisma.event.findUnique({
      where: { id: numericId },
    });
  }
  return null;
}

// PUT: Update an event
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const ev = await findEvent(id);

    if (!ev) {
      return NextResponse.json(
        { success: false, error: "Event not found" },
        { status: 404 }
      );
    }

    const body = await request.json();
    const { title, desc, date, startDate, endDate, time, location, image, status, highlights, registrationForm } = body;

    const updateData: any = {};
    if (title !== undefined) {
      updateData.title = title;
      let generatedSlug = slugify(title);
      let slugExists = await prisma.event.findFirst({
        where: {
          slug: generatedSlug,
          id: { not: ev.id },
        },
      });
      let counter = 1;
      while (slugExists) {
        generatedSlug = `${slugify(title)}-${counter}`;
        slugExists = await prisma.event.findFirst({
          where: {
            slug: generatedSlug,
            id: { not: ev.id },
          },
        });
        counter++;
      }
      updateData.slug = generatedSlug;
    }
    if (desc !== undefined) updateData.desc = desc;
    if (date !== undefined) updateData.date = date;
    if (startDate !== undefined) updateData.startDate = startDate;
    if (endDate !== undefined) updateData.endDate = endDate;
    if (time !== undefined) updateData.time = time;
    if (location !== undefined) updateData.location = location;
    if (image !== undefined) updateData.image = image;
    if (highlights !== undefined) updateData.highlights = highlights;
    if (registrationForm !== undefined) updateData.registrationForm = registrationForm;
    if (status !== undefined) {
      if (status !== "upcoming" && status !== "past") {
        return NextResponse.json(
          { success: false, error: "Status must be either 'upcoming' or 'past'." },
          { status: 400 }
        );
      }
      updateData.status = status;
    }

    const updatedEvent = await prisma.event.update({
      where: { id: ev.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, data: updatedEvent });
  } catch (error: any) {
    console.error("Failed to update event:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update event" },
      { status: 500 }
    );
  }
}

// DELETE: Delete an event
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const ev = await findEvent(id);

    if (!ev) {
      return NextResponse.json(
        { success: false, error: "Event not found" },
        { status: 404 }
      );
    }

    await prisma.event.delete({
      where: { id: ev.id },
    });

    return NextResponse.json({ success: true, message: "Event deleted successfully" });
  } catch (error: any) {
    console.error("Failed to delete event:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete event" },
      { status: 500 }
    );
  }
}
