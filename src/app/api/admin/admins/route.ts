import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";
import { hashPassword } from "@/utils/auth";

async function isSuperAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("admin_session")?.value;
  if (!token) return false;
  const payload = await verifySessionToken(token);
  return payload?.email === "admin@achariya.org";
}

// GET: List all admin accounts
export async function GET() {
  try {
    if (!(await isSuperAdmin())) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access. Only Super Admin can manage admin accounts." },
        { status: 401 }
      );
    }

    await dbConnect();
    const admins = await prisma.admin.findMany({
      select: {
        id: true,
        email: true,
        role: true,
        accessiblePages: true,
        authorizedSchools: true,
      },
      orderBy: { id: "asc" },
    });

    return NextResponse.json({ success: true, data: admins });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to retrieve admins." },
      { status: 500 }
    );
  }
}

// POST: Create a new admin account
export async function POST(request: Request) {
  try {
    if (!(await isSuperAdmin())) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access. Only Super Admin can manage admin accounts." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { email, password, role, accessiblePages, authorizedSchools } = body;

    if (!email || !password || !role) {
      return NextResponse.json(
        { success: false, error: "Please enter email, password, and role." },
        { status: 400 }
      );
    }

    await dbConnect();

    // Check if email already exists
    const existing = await prisma.admin.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: "Admin with this email already exists." },
        { status: 400 }
      );
    }

    const hashedPassword = hashPassword(password);
    const newAdmin = await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
        role,
        accessiblePages: accessiblePages || [],
        authorizedSchools: authorizedSchools || [],
      },
    });

    return NextResponse.json({
      success: true,
      data: {
        id: newAdmin.id,
        email: newAdmin.email,
        role: newAdmin.role,
        accessiblePages: newAdmin.accessiblePages,
        authorizedSchools: newAdmin.authorizedSchools,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create admin account." },
      { status: 500 }
    );
  }
}
