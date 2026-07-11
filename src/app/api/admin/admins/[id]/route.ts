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

// PUT: Update an existing admin's details
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isSuperAdmin())) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access. Only Super Admin can manage admin accounts." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return NextResponse.json({ success: false, error: "Invalid admin ID." }, { status: 400 });
    }

    await dbConnect();
    const admin = await prisma.admin.findUnique({ where: { id: numericId } });
    if (!admin) {
      return NextResponse.json({ success: false, error: "Admin not found." }, { status: 404 });
    }

    // Do not allow updating the super admin's email or role to non-super
    if (admin.email === "admin@achariya.org") {
      return NextResponse.json(
        { success: false, error: "Cannot modify the primary Super Admin account role or permissions." },
        { status: 400 }
      );
    }

    const body = await request.json();
    const { email, password, role, accessiblePages, authorizedSchools } = body;

    const updateData: any = {};
    if (email !== undefined) {
      // Check if email already in use
      const existing = await prisma.admin.findUnique({ where: { email } });
      if (existing && existing.id !== numericId) {
        return NextResponse.json(
          { success: false, error: "Email is already in use by another admin." },
          { status: 400 }
        );
      }
      updateData.email = email;
    }

    if (password) {
      updateData.password = hashPassword(password);
    }

    if (role !== undefined) updateData.role = role;
    if (accessiblePages !== undefined) updateData.accessiblePages = accessiblePages;
    if (authorizedSchools !== undefined) updateData.authorizedSchools = authorizedSchools;

    const updated = await prisma.admin.update({
      where: { id: numericId },
      data: updateData,
    });

    return NextResponse.json({
      success: true,
      data: {
        id: updated.id,
        email: updated.email,
        role: updated.role,
        accessiblePages: updated.accessiblePages,
        authorizedSchools: updated.authorizedSchools,
      },
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update admin account." },
      { status: 500 }
    );
  }
}

// DELETE: Delete an admin account
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    if (!(await isSuperAdmin())) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access. Only Super Admin can manage admin accounts." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const numericId = parseInt(id, 10);
    if (isNaN(numericId)) {
      return NextResponse.json({ success: false, error: "Invalid admin ID." }, { status: 400 });
    }

    await dbConnect();
    const admin = await prisma.admin.findUnique({ where: { id: numericId } });
    if (!admin) {
      return NextResponse.json({ success: false, error: "Admin not found." }, { status: 404 });
    }

    // Do not allow deleting the super admin
    if (admin.email === "admin@achariya.org") {
      return NextResponse.json(
        { success: false, error: "Cannot delete the primary Super Admin account." },
        { status: 400 }
      );
    }

    await prisma.admin.delete({ where: { id: numericId } });

    return NextResponse.json({ success: true, message: "Admin account deleted successfully." });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete admin account." },
      { status: 500 }
    );
  }
}
