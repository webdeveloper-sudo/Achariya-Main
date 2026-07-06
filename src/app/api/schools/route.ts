import { NextResponse } from "next/server";
import { getSchoolsList } from "@/utils/schools";

export async function GET() {
  try {
    const schools = await getSchoolsList(true);
    return NextResponse.json({ success: true, data: schools });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch schools list" },
      { status: 500 }
    );
  }
}
