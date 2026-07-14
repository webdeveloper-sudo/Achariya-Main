import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";

// GET: Retrieve all concept subjects with topic count
export async function GET() {
  try {
    await dbConnect();
    const subjects = await prisma.conceptSubject.findMany({
      include: {
        _count: {
          select: { topics: true }
        }
      },
      orderBy: { name: "asc" }
    });

    return NextResponse.json({ success: true, data: subjects });
  } catch (error: any) {
    console.error("Failed to fetch concept subjects:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch subjects." },
      { status: 500 }
    );
  }
}
