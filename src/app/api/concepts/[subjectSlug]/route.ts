import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";

// GET: Retrieve a specific subject by slug with its topics (brief details)
export async function GET(
  request: Request,
  { params }: { params: Promise<{ subjectSlug: string }> }
) {
  let subjectSlug = "";
  try {
    const resolvedParams = await params;
    subjectSlug = resolvedParams.subjectSlug;
    await dbConnect();

    const subject = await prisma.conceptSubject.findUnique({
      where: { slug: subjectSlug },
      include: {
        topics: {
          select: {
            id: true,
            title: true,
            slug: true,
            createdAt: true
          },
          orderBy: { createdAt: "desc" }
        }
      }
    });

    if (!subject) {
      return NextResponse.json({ success: false, error: "Subject not found." }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: subject });
  } catch (error: any) {
    console.error(`Failed to fetch subject ${subjectSlug}:`, error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch subject details." },
      { status: 500 }
    );
  }
}
