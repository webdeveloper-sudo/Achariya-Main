import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";

// GET & POST: Admin Subjects list and creation
export async function GET() {
  try {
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

    const subjects = await prisma.conceptSubject.findMany({
      include: {
        _count: { select: { topics: true } }
      },
      orderBy: { name: "asc" }
    });

    return NextResponse.json({ success: true, data: subjects });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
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
    const { name, slug, description } = body;

    if (!name || !slug || !description) {
      return NextResponse.json({ success: false, error: "Missing required fields" }, { status: 400 });
    }

    // Clean slug
    const cleanedSlug = slug.toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-");

    const exists = await prisma.conceptSubject.findUnique({ where: { slug: cleanedSlug } });
    if (exists) {
      return NextResponse.json({ success: false, error: "Subject slug already exists" }, { status: 400 });
    }

    const newSubject = await prisma.conceptSubject.create({
      data: {
        name,
        slug: cleanedSlug,
        description
      }
    });

    return NextResponse.json({ success: true, data: newSubject });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

// DELETE: Delete a subject by its numeric ID passed via query param or header (or dynamic sub-route)
// For simplicity, we can let subjects be deleted by creating a DELETE method or endpoint.
// Let's implement DELETE here too using subject ID via request params or searchParams.
export async function DELETE(request: Request) {
  try {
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

    const { searchParams } = new URL(request.url);
    const idStr = searchParams.get("id");
    if (!idStr) {
      return NextResponse.json({ success: false, error: "Missing subject ID parameter" }, { status: 400 });
    }

    const numericId = parseInt(idStr, 10);
    if (isNaN(numericId)) {
      return NextResponse.json({ success: false, error: "Invalid subject ID" }, { status: 400 });
    }

    await prisma.conceptSubject.delete({
      where: { id: numericId }
    });

    return NextResponse.json({ success: true, message: "Subject deleted successfully." });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
