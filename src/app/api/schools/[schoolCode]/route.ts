import { NextResponse } from "next/server";
import { getSchoolsList } from "@/utils/schools";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ schoolCode: string }> }
) {
  try {
    const { schoolCode } = await params;
    const schools = await getSchoolsList(true);
    const school = schools.find((s) => s.schoolCode.toLowerCase() === schoolCode.toLowerCase());

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found or access denied" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: school });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch school details" },
      { status: 500 }
    );
  }
}
