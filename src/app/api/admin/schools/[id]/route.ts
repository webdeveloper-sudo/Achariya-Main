import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { syncLocalSchoolsData } from "@/utils/schools";

async function findSchool(id: string) {
  const numericId = parseInt(id, 10);
  if (!isNaN(numericId)) {
    return await prisma.school.findUnique({
      where: { id: numericId },
    });
  }
  return null;
}

// GET: Retrieve a single school's details for edit prep
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const school = await findSchool(id);

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found" },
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

// PUT: Update an existing school profile
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const school = await findSchool(id);

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found" },
        { status: 404 }
      );
    }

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

    const updateData: any = {};
    if (schoolCode !== undefined) updateData.schoolCode = schoolCode;
    if (schoolName !== undefined) updateData.schoolName = schoolName;
    if (shortName !== undefined) updateData.shortName = shortName;
    if (board !== undefined) updateData.board = board;
    if (boardAffiliation !== undefined) updateData.boardAffiliation = boardAffiliation;
    if (affiliationNumber !== undefined) updateData.affiliationNumber = affiliationNumber;
    if (establishedYear !== undefined) updateData.establishedYear = establishedYear ? String(establishedYear) : null;
    if (type !== undefined) updateData.type = type;
    if (campusType !== undefined) updateData.campusType = campusType;
    if (city !== undefined) updateData.city = city;
    if (district !== undefined) updateData.district = district;
    if (state !== undefined) updateData.state = state;
    if (address !== undefined) updateData.address = address;
    if (gpsLocation !== undefined) updateData.gpsLocation = gpsLocation;
    if (contacts !== undefined) updateData.contacts = contacts;
    if (emails !== undefined) updateData.emails = emails;
    if (principal !== undefined) updateData.principal = principal;
    if (website !== undefined) updateData.website = website;
    if (socialMedia !== undefined) updateData.socialMedia = socialMedia;
    if (carouselImages !== undefined) updateData.carouselImages = carouselImages;
    if (studentImages !== undefined) updateData.studentImages = studentImages;
    if (infraImages !== undefined) updateData.infraImages = infraImages;
    if (stagesOfSchooling !== undefined) updateData.stagesOfSchooling = stagesOfSchooling;
    if (classesOffered !== undefined) updateData.classesOffered = classesOffered;
    if (uptoGrade !== undefined) updateData.uptoGrade = uptoGrade;
    if (mandatoryDisclosureDocumentDriveLink !== undefined)
      updateData.mandatoryDisclosureDocumentDriveLink = mandatoryDisclosureDocumentDriveLink;
    if (successStories !== undefined) updateData.successStories = successStories;
    if (parentTrust !== undefined) updateData.parentTrust = parentTrust;

    const updatedSchool = await prisma.school.update({
      where: { id: school.id },
      data: updateData,
    });

    // Sync updates back to src/data/allSchoolsData.ts
    await syncLocalSchoolsData();

    return NextResponse.json({ success: true, data: updatedSchool });
  } catch (error: any) {
    console.error("Failed to update school:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update school profile" },
      { status: 500 }
    );
  }
}

// DELETE: Remove a school profile
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const school = await findSchool(id);

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found" },
        { status: 404 }
      );
    }

    await prisma.school.delete({
      where: { id: school.id },
    });

    // Sync updates back to src/data/allSchoolsData.ts
    await syncLocalSchoolsData();

    return NextResponse.json({ success: true, message: "School deleted successfully" });
  } catch (error: any) {
    console.error("Failed to delete school:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete school profile" },
      { status: 500 }
    );
  }
}
