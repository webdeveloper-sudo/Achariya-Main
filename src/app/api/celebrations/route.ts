import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import fs from "fs";
import path from "path";

function getStaticCelebrations() {
  const celPath = path.join(process.cwd(), "src", "data", "celebrationsData.json");
  const data = JSON.parse(fs.readFileSync(celPath, "utf8"));
  return data.sort((a: any, b: any) => b.id - a.id);
}

export async function GET() {
  const mode = process.env.NEXT_DATA_FETCHING_MODE || "dynamic";

  if (mode === "static") {
    try {
      const celebrations = getStaticCelebrations();
      return NextResponse.json({ success: true, data: celebrations });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: err.message || "Failed to fetch static celebrations" },
        { status: 500 }
      );
    }
  }

  // Dynamic mode
  try {
    await dbConnect();
    const celebrations = await prisma.celebration.findMany({
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ success: true, data: celebrations });
  } catch (error: any) {
    console.warn("Database fetch failed, falling back to static celebrations:", error);
    try {
      const celebrations = getStaticCelebrations();
      return NextResponse.json({ success: true, data: celebrations, fallback: true });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: error.message || "Failed to fetch celebrations" },
        { status: 500 }
      );
    }
  }
}
