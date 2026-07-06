import { PrismaClient } from "../generated/client3";
import fs from "fs";
import path from "path";
import { hashPassword } from "./auth";
import { allSchoolsData } from "../data/allSchoolsData";

// Caching PrismaClient globally to avoid multiple connections in hot-reload
let cachedPrisma: PrismaClient;

if (process.env.NODE_ENV === "production") {
  cachedPrisma = new PrismaClient();
} else {
  if (!(global as any).prisma) {
    (global as any).prisma = new PrismaClient();
  }
  cachedPrisma = (global as any).prisma;
}

export const prisma = cachedPrisma;

export async function dbConnect() {
  // Ensure connection and run seeding if required
  await seedDatabase();
  return prisma;
}

async function seedDatabase() {
  try {
    // 1. Seed Admin
    const adminCount = await prisma.admin.count();
    if (adminCount === 0) {
      const hashedPassword = hashPassword("123");
      await prisma.admin.create({
        data: {
          email: "admin@achariya.org",
          password: hashedPassword,
        },
      });
      console.log("Admin table seeded successfully.");
    }

    // 2. Seed Blogs
    const blogCount = await prisma.blog.count();
    if (blogCount === 0) {
      const blogsPath = path.join(process.cwd(), "src", "data", "blogsData.json");
      if (fs.existsSync(blogsPath)) {
        const blogsData = JSON.parse(fs.readFileSync(blogsPath, "utf8"));
        // Create each blog to ensure correct schema ingestion
        for (const blog of blogsData) {
          await prisma.blog.create({
            data: {
              id: blog.id,
              slug: blog.slug,
              title: blog.title,
              excerpt: blog.excerpt,
              category: blog.category,
              image: blog.image,
              author: blog.author,
              authorRole: blog.authorRole || "Contributor",
              authorAvatar: blog.authorAvatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
              date: blog.date,
              readTime: blog.readTime,
              commentsCount: blog.commentsCount ?? 0,
              archiveMonth: blog.archiveMonth || new Date(blog.date).toLocaleString("default", { month: "long", year: "numeric" }),
              tags: blog.tags || [],
              sections: blog.sections || [],
              content: blog.content || "",
            },
          });
        }
        console.log("Blogs table seeded successfully from blogsData.json.");
      }
    }

    // 3. Seed Events
    const eventCount = await prisma.event.count();
    if (eventCount === 0) {
      const mockEvents = [
        {
          id: 1,
          slug: "bmit-mapping-parenting-workshop",
          title: "BMIT Mapping & Parenting Workshop",
          desc: "A hands-on session for parents to understand visual, auditory, and kinesthetic profiles and how to guide learning.",
          date: "July 15, 2026",
          startDate: "2026-07-15",
          endDate: "2026-07-15",
          time: "10:00 AM - 1:00 PM",
          location: "Main Auditorium, Puducherry",
          image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
          status: "upcoming",
          highlights: ["Interactive sessions", "Q&A with mentors"],
        },
        {
          id: 2,
          slug: "national-science-ai-expo-2026",
          title: "National Science & AI Expo 2026",
          desc: "Exhibiting dynamic student creations in artificial intelligence, voice assistants, and robotics prototypes.",
          date: "August 04 - 06, 2026",
          startDate: "2026-08-04",
          endDate: "2026-08-06",
          time: "9:00 AM - 4:00 PM",
          location: "Indoor Stadium, Chennai Campus",
          image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
          status: "upcoming",
          highlights: ["Project showcases", "AI models display"],
        },
        {
          id: 3,
          slug: "achariya-annual-sports-day-meet",
          title: "Achariya Annual Sports Day Meet",
          desc: "Celebrating student balance and physical excellence with track sprints, gymnastics, and yoga formations.",
          date: "August 28, 2026",
          startDate: "2026-08-28",
          endDate: "2026-08-28",
          time: "8:00 AM - 2:00 PM",
          location: "Athletics Complex, Erode Campus",
          image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
          status: "upcoming",
          highlights: ["Relay race", "Gymnastics display"],
        },
        {
          id: 4,
          slug: "montessori-kindergarten-graduation-day",
          title: "Montessori Kindergarten Graduation Day",
          desc: "Celebrating the transition of our early-years learners into primary schooling stages.",
          date: "May 12, 2026",
          startDate: "2026-05-12",
          endDate: "2026-05-12",
          time: "10:00 AM - 12:30 PM",
          location: "Feeder Campus, Puducherry",
          image: "https://images.unsplash.com/photo-1544717297-fa95b6ee9643?q=80&w=800&auto=format&fit=crop",
          status: "past",
          highlights: ["Certificates distribution", "Group photos"],
        },
        {
          id: 5,
          slug: "inter-school-chess-strategy-cup",
          title: "Inter-School Chess & Strategy Cup",
          desc: "A strategic tournament hosting players from 25 CBSE schools across South India.",
          date: "April 18 - 19, 2026",
          startDate: "2026-04-18",
          endDate: "2026-04-19",
          time: "9:00 AM - 5:00 PM",
          location: "Seminar Hall, Coimbatore Campus",
          image: "https://images.unsplash.com/photo-1529699211952-734e80c4d42b?q=80&w=800&auto=format&fit=crop",
          status: "past",
          highlights: ["Strategy analysis", "Top 3 awards"],
        },
        {
          id: 6,
          slug: "golden-smile-meditation-retreat",
          title: "Golden Smile Meditation Retreat",
          desc: "A weekend concentration and stress-management session for secondary students before board exams.",
          date: "March 20, 2026",
          startDate: "2026-03-20",
          endDate: "2026-03-20",
          time: "7:00 AM - 9:00 AM",
          location: "Green Glades, Villupuram Campus",
          image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
          status: "past",
          highlights: ["Deep breathing exercises", "Silence session"],
        },
      ];
      await prisma.event.createMany({
        data: mockEvents,
      });
      console.log("Events table seeded successfully.");
    }

    // 4. Seed Celebrations
    const celebrationCount = await prisma.celebration.count();
    if (celebrationCount === 0) {
      const celebrationsPath = path.join(process.cwd(), "src", "data", "celebrationsData.json");
      if (fs.existsSync(celebrationsPath)) {
        const celebrationsData = JSON.parse(fs.readFileSync(celebrationsPath, "utf8"));
        for (const cel of celebrationsData) {
          await prisma.celebration.create({
            data: {
              id: cel.id,
              slug: cel.slug,
              title: cel.title,
              desc: cel.desc,
              inDepthDesc: cel.inDepthDesc,
              date: cel.date,
              highlights: cel.highlights || [],
              image: cel.image,
              iconName: cel.iconName || "Sparkles",
              gallery: cel.gallery || [],
            },
          });
        }
        console.log("Celebrations table seeded successfully from celebrationsData.json.");
      }
    }

    // 5. Seed Schools
    const schoolCount = await prisma.school.count();
    if (schoolCount === 0) {
      for (const school of allSchoolsData) {
        await prisma.school.create({
          data: {
            id: school.id,
            schoolCode: school.schoolCode,
            schoolName: school.schoolName,
            shortName: school.shortName,
            board: school.board,
            boardAffiliation: (school as any).boardAffiliation || null,
            affiliationNumber: (school as any).affiliationNumber || null,
            establishedYear: school.establishedYear ? String(school.establishedYear) : null,
            type: school.type,
            campusType: (school as any).campusType || "Urban",
            city: school.city,
            district: school.district,
            state: school.state,
            address: school.address as any,
            gpsLocation: school.gpsLocation as any,
            contacts: school.contacts as any,
            emails: school.emails as any,
            principal: school.principal as any,
            website: school.website,
            socialMedia: school.socialMedia as any,
            carouselImages: school.carouselImages || [],
            studentImages: (school as any).studentImages || [],
            infraImages: (school as any).infraImages || [],
            stagesOfSchooling: school.stagesOfSchooling || [],
            classesOffered: school.classesOffered || [],
            uptoGrade: school.uptoGrade || null,
            mandatoryDisclosureDocumentDriveLink: (school as any).mandatoryDisclosureDocumentDriveLink || null,
            successStories: (school as any).successStories || [],
            parentTrust: (school as any).parentTrust || [],
          },
        });
      }
      console.log("Schools table seeded successfully from allSchoolsData.ts.");
    }
  } catch (error) {
    console.error("Seeding database failed:", error);
  }
}
