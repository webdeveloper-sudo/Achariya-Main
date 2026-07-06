import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import fs from "fs";
import path from "path";

function getStaticEvents() {
  const eventsPath = path.join(process.cwd(), "src", "data", "eventsData.json");
  const data = JSON.parse(fs.readFileSync(eventsPath, "utf8"));
  return data.sort((a: any, b: any) => b.id - a.id);
}

export async function GET() {
  const mode = process.env.NEXT_DATA_FETCHING_MODE || "dynamic";

  if (mode === "static") {
    try {
      const events = getStaticEvents();
      return NextResponse.json({ success: true, data: events });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: err.message || "Failed to fetch static events" },
        { status: 500 }
      );
    }
  }

  // Dynamic mode
  try {
    await dbConnect();
    const events = await prisma.event.findMany({
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ success: true, data: events });
  } catch (error: any) {
    console.warn("Database fetch failed, falling back to static events:", error);
    try {
      const events = getStaticEvents();
      return NextResponse.json({ success: true, data: events, fallback: true });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: error.message || "Failed to fetch events" },
        { status: 500 }
      );
    }
  }
}
