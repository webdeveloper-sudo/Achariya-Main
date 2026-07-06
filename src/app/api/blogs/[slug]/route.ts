import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import fs from "fs";
import path from "path";

function getStaticBlogBySlug(slug: string) {
  const blogsPath = path.join(process.cwd(), "src", "data", "blogsData.json");
  const data = JSON.parse(fs.readFileSync(blogsPath, "utf8"));
  return data.find((b: any) => b.slug === slug) || null;
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const mode = process.env.NEXT_DATA_FETCHING_MODE || "dynamic";
  const { slug } = await params;

  if (mode === "static") {
    try {
      const blog = getStaticBlogBySlug(slug);
      if (!blog) {
        return NextResponse.json(
          { success: false, error: "Blog post not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: blog });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: err.message || "Failed to fetch static blog" },
        { status: 500 }
      );
    }
  }

  // Dynamic mode
  try {
    await dbConnect();
    const blog = await prisma.blog.findUnique({
      where: { slug },
    });
    if (!blog) {
      const staticBlog = getStaticBlogBySlug(slug);
      if (staticBlog) {
        return NextResponse.json({ success: true, data: staticBlog });
      }
      return NextResponse.json(
        { success: false, error: "Blog post not found" },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: blog });
  } catch (error: any) {
    console.warn("Database fetch failed, falling back to static blog slug lookup:", error);
    try {
      const blog = getStaticBlogBySlug(slug);
      if (!blog) {
        return NextResponse.json(
          { success: false, error: "Blog post not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ success: true, data: blog, fallback: true });
    } catch (err: any) {
      return NextResponse.json(
        { success: false, error: error.message || "Failed to fetch blog post" },
        { status: 500 }
      );
    }
  }
}
