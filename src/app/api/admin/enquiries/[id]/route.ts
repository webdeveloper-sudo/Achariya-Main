import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";

// PUT: Update status of an enquiry (with campus scoping check)
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return NextResponse.json({ success: false, error: "Invalid enquiry ID" }, { status: 400 });
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) {
      return NextResponse.json({ success: false, error: "Unauthorized access" }, { status: 401 });
    }

    const payload = await verifySessionToken(token);
    if (!payload) {
      return NextResponse.json({ success: false, error: "Invalid session token" }, { status: 401 });
    }

    await dbConnect();
    const admin = await prisma.admin.findUnique({
      where: { email: payload.email }
    });

    if (!admin) {
      return NextResponse.json({ success: false, error: "Admin user not found" }, { status: 401 });
    }

    // Access control: Must be super admin OR have /admin/enquiries in accessiblePages
    const isPrimarySuper = ["admin@achariya.org", "admin@achairya.org"].includes(admin.email.toLowerCase());
    const isSuperAdmin = isPrimarySuper || admin.role === "SUPER_ADMIN";
    const hasPageAccess = admin.accessiblePages.includes("/admin/enquiries");

    if (!isSuperAdmin && !hasPageAccess) {
      return NextResponse.json(
        { success: false, error: "Access denied." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json({ success: false, error: "Missing status field" }, { status: 400 });
    }

    const enquiry = await prisma.enquiry.findUnique({
      where: { id: numericId }
    });

    if (!enquiry) {
      return NextResponse.json({ success: false, error: "Enquiry not found" }, { status: 404 });
    }

    // Campus-based scoping authorization check for update
    const isCampusUser = admin.role === "SCHOOL_CAMPUS_ADMIN" || admin.role === "SCHOOL_CAMPUS_HEAD";
    if (isCampusUser && !admin.authorizedSchools.includes("*")) {
      const schools = await prisma.school.findMany({
        where: { schoolCode: { in: admin.authorizedSchools } }
      });
      const campusNames = schools.map(s => s.schoolName.toLowerCase().trim());
      const campusShorts = schools.map(s => s.shortName.toLowerCase().trim());
      const combinedCampuses = Array.from(new Set([...campusNames, ...campusShorts]));

      const eCampus = (enquiry.campus || "").toLowerCase().trim();
      const isAuthorized = combinedCampuses.some(
        (c) => eCampus === c || eCampus.includes(c) || c.includes(eCampus)
      );

      if (!isAuthorized) {
        return NextResponse.json(
          { success: false, error: "Unauthorized to modify enquiries for this campus branch." },
          { status: 403 }
        );
      }
    }

    const updated = await prisma.enquiry.update({
      where: { id: numericId },
      data: { status }
    });

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update status." },
      { status: 500 }
    );
  }
}
