import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";

// GET: Retrieve enquiries with role-based and campus-based filtering
export async function GET() {
  try {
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
      where: { email: payload.email },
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
        { success: false, error: "Access denied. Page not allocated to your profile." },
        { status: 403 }
      );
    }

    let enquiries = await prisma.enquiry.findMany({
      orderBy: { createdAt: "desc" }
    });

    // Campus-based scoping
    const isCampusUser = admin.role === "SCHOOL_CAMPUS_ADMIN" || admin.role === "SCHOOL_CAMPUS_HEAD";
    if (isCampusUser && !admin.authorizedSchools.includes("*")) {
      const schools = await prisma.school.findMany({
        where: { schoolCode: { in: admin.authorizedSchools } }
      });
      const campusNames = schools.map(s => s.schoolName.toLowerCase().trim());
      const campusShorts = schools.map(s => s.shortName.toLowerCase().trim());
      const combinedCampuses = Array.from(new Set([...campusNames, ...campusShorts]));

      enquiries = enquiries.filter((e) => {
        if (!e.campus) return false;
        const eCampus = e.campus.toLowerCase().trim();
        return combinedCampuses.some(
          (c) => eCampus === c || eCampus.includes(c) || c.includes(eCampus)
        );
      });
    }

    return NextResponse.json({ success: true, data: enquiries });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch enquiries." },
      { status: 500 }
    );
  }
}
