import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import fs from "fs";
import path from "path";

function getStaticBlogs() {
  const blogsPath = path.join(process.cwd(), "src", "data", "blogsData.json");
  const data = JSON.parse(fs.readFileSync(blogsPath, "utf8"));
  return data.sort((a: any, b: any) => b.id - a.id);
}

export async function GET() {
  const mode = process.env.NEXT_DATA_FETCHING_MODE || "dynamic";

  if (mode === "static") {
    try {
      const blogs = getStaticBlogs();
      return NextResponse.json({ success: true, data: blogs });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: err.message || "Failed to fetch static blogs" },
        { status: 500 }
      );
    }
  }

  // Dynamic mode
  try {
    await dbConnect();
    const blogs = await prisma.blog.findMany({
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ success: true, data: blogs });
  } catch (error: any) {
    console.warn("Database fetch failed, falling back to static blogs:", error);
    try {
      const blogs = getStaticBlogs();
      return NextResponse.json({ success: true, data: blogs, fallback: true });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: error.message || "Failed to fetch blogs" },
        { status: 500 }
      );
    }
  }
}
