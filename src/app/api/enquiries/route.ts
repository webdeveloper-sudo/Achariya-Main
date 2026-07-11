import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";

// POST: Public submission endpoint for admission enquiries
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      studentName,
      parentName,
      phone,
      email,
      grade,
      region,
      campus,
      message,
      sourcePage
    } = body;

    // Required fields check
    if (!studentName || !parentName || !phone || !grade || !region || !campus) {
      return NextResponse.json(
        { success: false, error: "Missing required fields. Please complete all fields." },
        { status: 400 }
      );
    }

    await dbConnect();
    const newEnquiry = await prisma.enquiry.create({
      data: {
        studentName,
        parentName,
        phone,
        email: email || null,
        grade,
        region,
        campus,
        message: message || null,
        sourcePage: sourcePage || "home",
        status: "Pending" // Default status
      }
    });

    return NextResponse.json({ success: true, data: newEnquiry });
  } catch (error: any) {
    console.error("Failed to save enquiry:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}
