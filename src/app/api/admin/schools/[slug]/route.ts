import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { syncLocalSchoolsData } from "@/utils/schools";
import { slugify } from "@/utils/slugify";
import { verifySessionToken } from "@/utils/session";

async function findSchool(slug: string) {
  // 1. Try to find by numeric ID
  const numericId = parseInt(slug, 10);
  if (!isNaN(numericId)) {
    const school = await prisma.school.findUnique({
      where: { id: numericId },
    });
    if (school) return school;
  }

  // 2. Try to find by schoolCode
  const schoolByCode = await prisma.school.findUnique({
    where: { schoolCode: slug },
  }) || await prisma.school.findUnique({
    where: { schoolCode: slug.toUpperCase() },
  });
  if (schoolByCode) return schoolByCode;

  // 3. Try to find by slugified shortName
  const schools = await prisma.school.findMany();
  const schoolBySlug = schools.find((s) => slugify(s.shortName) === slug.toLowerCase());
  return schoolBySlug || null;
}

// Scoping check helper
async function checkSchoolAccess(schoolCode: string) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) return false;
    const payload = await verifySessionToken(token);
    if (!payload) return false;

    const admin = await prisma.admin.findUnique({
      where: { email: payload.email },
    });

    if (!admin) return false;
    
    // Super admins (e.g. admin@achariya.org or SUPER_ADMIN role) have unlimited access
    if (
      admin.email === "admin@achariya.org" ||
      admin.role === "SUPER_ADMIN" ||
      admin.authorizedSchools.includes("*")
    ) {
      return true;
    }

    return admin.authorizedSchools.includes(schoolCode);
  } catch (err) {
    return false;
  }
}

// GET: Retrieve a single school's details for edit prep by id or slug
export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const school = await findSchool(slug);

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found" },
        { status: 404 }
      );
    }

    // Access authorization check
    if (!(await checkSchoolAccess(school.schoolCode))) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access to this school campus." },
        { status: 403 }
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
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const school = await findSchool(slug);

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found" },
        { status: 404 }
      );
    }

    // Access authorization check
    if (!(await checkSchoolAccess(school.schoolCode))) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access to this school campus." },
        { status: 403 }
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
      faqs,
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
    if (faqs !== undefined) updateData.faqs = faqs;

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
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    await dbConnect();
    const { slug } = await params;
    const school = await findSchool(slug);

    if (!school) {
      return NextResponse.json(
        { success: false, error: "School not found" },
        { status: 404 }
      );
    }

    // Access authorization check
    if (!(await checkSchoolAccess(school.schoolCode))) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access to this school campus." },
        { status: 403 }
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
