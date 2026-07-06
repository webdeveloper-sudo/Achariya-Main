import { dbConnect, prisma } from "./db";
import { allSchoolsData } from "../data/allSchoolsData";
import { cookies } from "next/headers";
import { verifySessionToken } from "./session";

export async function getSchoolsList(checkAdminScope = true) {
  const mode = process.env.NEXT_DATA_FETCHING_MODE || "dynamic";

  // Check if admin is logged in (if checkAdminScope is true)
  let authorizedCodes: string[] | null = null;
  if (checkAdminScope) {
    try {
      const cookieStore = await cookies();
      const token = cookieStore.get("admin_session")?.value;
      if (token) {
        const payload = await verifySessionToken(token);
        if (payload?.email) {
          await dbConnect();
          const admin = await prisma.admin.findUnique({
            where: { email: payload.email },
          });
          if (admin && admin.authorizedSchools && admin.authorizedSchools.length > 0) {
            // Check if superadmin
            if (!admin.authorizedSchools.includes("*")) {
              authorizedCodes = admin.authorizedSchools;
            }
          }
        }
      }
    } catch (e) {
      // Fail silently (e.g. during static page generation paths)
    }
  }

  // Get raw list
  let schools = allSchoolsData;
  if (mode === "dynamic") {
    try {
      await dbConnect();
      const dbSchools = await prisma.school.findMany({
        orderBy: { id: "asc" },
      });
      if (dbSchools && dbSchools.length > 0) {
        schools = dbSchools as any[];
      }
    } catch (err) {
      console.warn("Prisma school query failed, using static fallback:", err);
    }
  }

  // Filter by authorized schools if scoped
  if (authorizedCodes) {
    schools = schools.filter(s => authorizedCodes.includes(s.schoolCode));
  }

  return schools;
}

export async function syncLocalSchoolsData() {
  const fs = require("fs");
  const path = require("path");
  try {
    const schools = await prisma.school.findMany({
      orderBy: { id: "asc" },
    });
    const filePath = path.join(process.cwd(), "src", "data", "allSchoolsData.ts");
    const content = `export const allSchoolsData = ${JSON.stringify(schools, null, 2)};\n`;
    fs.writeFileSync(filePath, content, "utf8");
    console.log("Local allSchoolsData.ts sync completed.");
  } catch (err) {
    console.error("Failed to sync local schools file:", err);
  }
}
