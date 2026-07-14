import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";

// GET: Retrieve a specific topic detail by topic slug under a subject slug
export async function GET(
  request: Request,
  { params }: { params: Promise<{ subjectSlug: string; topicSlug: string }> }
) {
  try {
    const { subjectSlug, topicSlug } = await params;
    await dbConnect();

    // 1. Fetch the target topic
    const topic = await prisma.conceptTopic.findFirst({
      where: {
        slug: topicSlug,
        subject: { slug: subjectSlug }
      },
      include: {
        subject: true
      }
    });

    if (!topic) {
      return NextResponse.json({ success: false, error: "Topic not found." }, { status: 404 });
    }

    // 2. Fetch related topics (siblings) for the sidebar menu
    const siblingTopics = await prisma.conceptTopic.findMany({
      where: {
        subjectId: topic.subjectId,
        NOT: { id: topic.id }
      },
      select: {
        id: true,
        title: true,
        slug: true
      },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({
      success: true,
      data: {
        topic,
        relatedTopics: siblingTopics
      }
    });
  } catch (error: any) {
    console.error(`Failed to fetch topic details:`, error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch topic details." },
      { status: 500 }
    );
  }
}
