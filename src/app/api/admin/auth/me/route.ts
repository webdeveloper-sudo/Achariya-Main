import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifySessionToken } from "@/utils/session";
import { dbConnect, prisma } from "@/utils/db";

export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, error: "Not logged in" },
        { status: 401 }
      );
    }

    const payload = await verifySessionToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: "Invalid token" },
        { status: 401 }
      );
    }

    await dbConnect();
    const admin = await prisma.admin.findUnique({
      where: { email: payload.email },
      select: {
        id: true,
        email: true,
        role: true,
        accessiblePages: true,
        authorizedSchools: true,
      },
    });

    if (!admin) {
      return NextResponse.json(
        { success: false, error: "Admin not found" },
        { status: 401 }
      );
    }

    return NextResponse.json({ success: true, data: admin });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch session" },
      { status: 500 }
    );
  }
}
