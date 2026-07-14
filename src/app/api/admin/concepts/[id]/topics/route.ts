import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";

// GET & POST: Admin Topics list and creation by subject ID
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const subjectId = parseInt(id, 10);
    if (isNaN(subjectId)) {
      return NextResponse.json({ success: false, error: "Invalid subject ID" }, { status: 400 });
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

    const topics = await prisma.conceptTopic.findMany({
      where: { subjectId },
      orderBy: { createdAt: "desc" }
    });

    return NextResponse.json({ success: true, data: topics });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const subjectId = parseInt(id, 10);
    if (isNaN(subjectId)) {
      return NextResponse.json({ success: false, error: "Invalid subject ID" }, { status: 400 });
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
    const { title, slug, content } = body;

    if (!title || !slug || !content) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // Clean slug
    const cleanedSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");

    const exists = await prisma.conceptTopic.findUnique({ where: { slug: cleanedSlug } });
    if (exists) {
      return NextResponse.json({ success: false, error: "Topic slug already exists" }, { status: 400 });
    }

    const newTopic = await prisma.conceptTopic.create({
      data: {
        title,
        slug: cleanedSlug,
        content,
        subjectId
      }
    });

    return NextResponse.json({ success: true, data: newTopic });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
