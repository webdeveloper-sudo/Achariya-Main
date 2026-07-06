import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import fs from "fs";
import path from "path";

function getStaticCelebrationBySlug(slug: string) {
  const celPath = path.join(process.cwd(), "src", "data", "celebrationsData.json");
  const data = JSON.parse(fs.readFileSync(celPath, "utf8"));
  return data.find((c: any) => c.slug === slug) || null;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const mode = process.env.NEXT_DATA_FETCHING_MODE || "dynamic";
  const { slug } = await params;

  if (mode === "static") {
    try {
      const celebration = getStaticCelebrationBySlug(slug);
      if (!celebration) {
        return NextResponse.json(
          { success: false, error: "Celebration not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: celebration });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: err.message || "Failed to fetch static celebration" },
        { status: 500 }
      );
    }
  }

  // Dynamic mode
  try {
    await dbConnect();
    const celebration = await prisma.celebration.findUnique({
      where: { slug },
    });
    if (!celebration) {
      const staticCelebration = getStaticCelebrationBySlug(slug);
      if (staticCelebration) {
        return NextResponse.json({ success: true, data: staticCelebration });
      }
      return NextResponse.json(
        { success: false, error: "Celebration not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: celebration });
  } catch (error: any) {
    console.warn("Database fetch failed, falling back to static celebration slug lookup:", error);
    try {
      const celebration = getStaticCelebrationBySlug(slug);
      if (!celebration) {
        return NextResponse.json(
          { success: false, error: "Celebration not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: celebration, fallback: true });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: error.message || "Failed to fetch celebration" },
        { status: 500 }
      );
    }
  }
}
