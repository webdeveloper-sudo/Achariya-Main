import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { slugify } from "@/utils/slugify";

async function findCelebration(id: string) {
  const numericId = parseInt(id, 10);
  if (!isNaN(numericId)) {
    return await prisma.celebration.findUnique({
      where: { id: numericId },
    });
  }
  return null;
}

// GET: Get single celebration
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const celebration = await findCelebration(id);

    if (!celebration) {
      return NextResponse.json(
        { success: false, error: "Celebration not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: celebration });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch celebration" },
      { status: 500 }
    );
  }
}

// PUT: Update a celebration
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const celebration = await findCelebration(id);

    if (!celebration) {
      return NextResponse.json(
        { success: false, error: "Celebration not found" },
        { status: 404 }
      );
    }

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

    const updateData: any = {};
    if (title !== undefined) {
      updateData.title = title;
      // If title changes, update the slug (make sure it remains unique)
      let generatedSlug = slugify(title);
      let slugExists = await prisma.celebration.findFirst({
        where: {
          slug: generatedSlug,
          id: { not: celebration.id },
        },
      });
      let counter = 1;
      while (slugExists) {
        generatedSlug = `${slugify(title)}-${counter}`;
        slugExists = await prisma.celebration.findFirst({
          where: {
            slug: generatedSlug,
            id: { not: celebration.id },
          },
        });
        counter++;
      }
      updateData.slug = generatedSlug;
    }
    if (desc !== undefined) updateData.desc = desc;
    if (inDepthDesc !== undefined) updateData.inDepthDesc = inDepthDesc;
    if (date !== undefined) updateData.date = date;
    if (highlights !== undefined) updateData.highlights = highlights;
    if (image !== undefined) updateData.image = image;
    if (iconName !== undefined) updateData.iconName = iconName;
    if (gallery !== undefined) updateData.gallery = gallery;

    const updatedFest = await prisma.celebration.update({
      where: { id: celebration.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, data: updatedFest });
  } catch (error: any) {
    console.error("Failed to update celebration:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update celebration" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a celebration
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const celebration = await findCelebration(id);

    if (!celebration) {
      return NextResponse.json(
        { success: false, error: "Celebration not found" },
        { status: 404 }
      );
    }

    await prisma.celebration.delete({
      where: { id: celebration.id },
    });

    return NextResponse.json({ success: true, message: "Celebration deleted successfully" });
  } catch (error: any) {
    console.error("Failed to delete celebration:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete celebration" },
      { status: 500 }
    );
  }
}
