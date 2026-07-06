import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { getSchoolsList, syncLocalSchoolsData } from "@/utils/schools";

// GET: List all schools for admin with optional search
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");

    // Retrieve schools scoped by logged-in admin's permissions
    let schools = await getSchoolsList(true);

    if (q) {
      const lowerQ = q.toLowerCase();
      schools = schools.filter(
        (s) =>
          s.schoolName.toLowerCase().includes(lowerQ) ||
          s.shortName.toLowerCase().includes(lowerQ) ||
          s.schoolCode.toLowerCase().includes(lowerQ) ||
          s.city.toLowerCase().includes(lowerQ)
      );
    }

    return NextResponse.json({ success: true, data: schools });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch schools list" },
      { status: 500 }
    );
  }
}

// POST: Create a new school
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();

    const {
      schoolCode,
      schoolName,
      shortName,
      board,
      boardAffiliation,
      affiliationNumber,
      establishedYear,
      type,
      campusType,
      city,
      district,
      state,
      address,
      gpsLocation,
      contacts,
      emails,
      principal,
      website,
      socialMedia,
      carouselImages,
      studentImages,
      infraImages,
      stagesOfSchooling,
      classesOffered,
      uptoGrade,
      mandatoryDisclosureDocumentDriveLink,
      successStories,
      parentTrust,
    } = body;

    // Required fields check
    if (!schoolCode || !schoolName || !shortName || !board || !type || !city || !district || !state || !address || !contacts || !emails || !principal || !website) {
      return NextResponse.json(
        { success: false, error: "Missing required core fields." },
        { status: 400 }
      );
    }

    // Uniqueness check for schoolCode
    const codeExists = await prisma.school.findUnique({
      where: { schoolCode },
    });
    if (codeExists) {
      return NextResponse.json(
        { success: false, error: `School with code "${schoolCode}" already exists.` },
        { status: 400 }
      );
    }

    // Auto-generate numeric ID
    const lastSchool = await prisma.school.findFirst({
      orderBy: { id: "desc" },
    });
    const nextId = lastSchool ? lastSchool.id + 1 : 1;

    const newSchool = await prisma.school.create({
      data: {
        id: nextId,
        schoolCode,
        schoolName,
        shortName,
        board,
        boardAffiliation: boardAffiliation || null,
        affiliationNumber: affiliationNumber || null,
        establishedYear: establishedYear ? String(establishedYear) : null,
        type,
        campusType: campusType || "Urban",
        city,
        district,
        state,
        address: address || {},
        gpsLocation: gpsLocation || {},
        contacts: contacts || {},
        emails: emails || {},
        principal: principal || {},
        website,
        socialMedia: socialMedia || {},
        carouselImages: carouselImages || [],
        studentImages: studentImages || [],
        infraImages: infraImages || [],
        stagesOfSchooling: stagesOfSchooling || [],
        classesOffered: classesOffered || [],
        uptoGrade: uptoGrade || null,
        mandatoryDisclosureDocumentDriveLink: mandatoryDisclosureDocumentDriveLink || null,
        successStories: successStories || [],
        parentTrust: parentTrust || [],
      },
    });

    // Synchronize updates back to src/data/allSchoolsData.ts
    await syncLocalSchoolsData();

    return NextResponse.json({ success: true, data: newSchool });
  } catch (error: any) {
    console.error("Failed to create school:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create school profile" },
      { status: 500 }
    );
  }
}
