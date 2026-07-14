import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";

// GET, PUT & DELETE: Admin specific Topic details and updates by numeric ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const topicId = parseInt(id, 10);
    if (isNaN(topicId)) {
      return NextResponse.json({ success: false, error: "Invalid topic ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const payload = await verifySessionToken(token);
    if (!payload) return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 });

    await dbConnect();
    const admin = await prisma.admin.findUnique({ where: { email: payload.email } });
    if (!admin) return NextResponse.json({ success: false, error: "Admin not found" }, { status: 401 });

    const isPrimarySuper = ["admin@achariya.org", "admin@achairya.org"].includes(admin.email.toLowerCase());
    const isSuperAdmin = isPrimarySuper || admin.role === "SUPER_ADMIN";
    const hasAccess = admin.accessiblePages.includes("/admin/concepts");

    if (!isSuperAdmin && !hasAccess) {
      return NextResponse.json({ success: false, error: "Forbidden access" }, { status: 403 });
    }

    const topic = await prisma.conceptTopic.findUnique({
      where: { id: topicId },
      include: { subject: true }
    });

    if (!topic) {
      return NextResponse.json({ success: false, error: "Topic not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: topic });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const topicId = parseInt(id, 10);
    if (isNaN(topicId)) {
      return NextResponse.json({ success: false, error: "Invalid topic ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const payload = await verifySessionToken(token);
    if (!payload) return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 });

    await dbConnect();
    const admin = await prisma.admin.findUnique({ where: { email: payload.email } });
    if (!admin) return NextResponse.json({ success: false, error: "Admin not found" }, { status: 401 });

    const isPrimarySuper = ["admin@achariya.org", "admin@achairya.org"].includes(admin.email.toLowerCase());
    const isSuperAdmin = isPrimarySuper || admin.role === "SUPER_ADMIN";
    const hasAccess = admin.accessiblePages.includes("/admin/concepts");

    if (!isSuperAdmin && !hasAccess) {
      return NextResponse.json({ success: false, error: "Forbidden access" }, { status: 403 });
    }

    const body = await request.json();
    const { title, slug, content, subjectId } = body;

    if (!title || !slug || !content || !subjectId) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    const cleanedSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");

    const exists = await prisma.conceptTopic.findFirst({
      where: {
        slug: cleanedSlug,
        NOT: { id: topicId }
      }
    });

    if (exists) {
      return NextResponse.json({ success: false, error: "Topic slug already exists" }, { status: 400 });
    }

    const updatedTopic = await prisma.conceptTopic.update({
      where: { id: topicId },
      data: {
        title,
        slug: cleanedSlug,
        content,
        subjectId: parseInt(subjectId, 10)
      }
    });

    return NextResponse.json({ success: true, data: updatedTopic });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const topicId = parseInt(id, 10);
    if (isNaN(topicId)) {
      return NextResponse.json({ success: false, error: "Invalid topic ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const payload = await verifySessionToken(token);
    if (!payload) return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 });

    await dbConnect();
    const admin = await prisma.admin.findUnique({ where: { email: payload.email } });
    if (!admin) return NextResponse.json({ success: false, error: "Admin not found" }, { status: 401 });

    const isPrimarySuper = ["admin@achariya.org", "admin@achairya.org"].includes(admin.email.toLowerCase());
    const isSuperAdmin = isPrimarySuper || admin.role === "SUPER_ADMIN";
    const hasAccess = admin.accessiblePages.includes("/admin/concepts");

    if (!isSuperAdmin && !hasAccess) {
      return NextResponse.json({ success: false, error: "Forbidden access" }, { status: 403 });
    }

    await prisma.conceptTopic.delete({
      where: { id: topicId }
    });

    return NextResponse.json({ success: true, message: "Topic deleted successfully." });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
