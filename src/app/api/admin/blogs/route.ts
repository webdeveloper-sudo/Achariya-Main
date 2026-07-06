import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { slugify } from "@/utils/slugify";

// GET: List blogs with optional search and category filters
export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const q = searchParams.get("q");

    const where: any = {};
    if (category && category !== "All") {
      where.category = category;
    }
    if (q) {
      where.OR = [
        { title: { contains: q, mode: "insensitive" } },
        { excerpt: { contains: q, mode: "insensitive" } },
        { tags: { has: q } },
      ];
    }

    const blogs = await prisma.blog.findMany({
      where,
      orderBy: { id: "desc" },
    });
    return NextResponse.json({ success: true, data: blogs });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to fetch blogs" },
      { status: 500 }
    );
  }
}

// POST: Create a new blog
export async function POST(request: Request) {
  try {
    await dbConnect();
    const body = await request.json();

    const {
      title,
      excerpt,
      category,
      image,
      author,
      authorRole,
      authorAvatar,
      date,
      readTime,
      tags,
      sections,
      content,
    } = body;

    // Validation
    if (!title || !excerpt || !category || !image || !author || !date || !readTime) {
      return NextResponse.json(
        { success: false, error: "Missing required fields (title, excerpt, category, image, author, date, readTime)." },
        { status: 400 }
      );
    }

    // Auto-generate numeric ID
    const lastBlog = await prisma.blog.findFirst({
      orderBy: { id: "desc" },
    });
    const nextId = lastBlog ? lastBlog.id + 1 : 1;

    // Generate unique slug
    let generatedSlug = slugify(title);
    // Ensure slug uniqueness
    let slugExists = await prisma.blog.findUnique({
      where: { slug: generatedSlug },
    });
    let counter = 1;
    while (slugExists) {
      generatedSlug = `${slugify(title)}-${counter}`;
      slugExists = await prisma.blog.findUnique({
        where: { slug: generatedSlug },
      });
      counter++;
    }

    const newBlog = await prisma.blog.create({
      data: {
        id: nextId,
        slug: generatedSlug,
        title,
        excerpt,
        category,
        image,
        author,
        authorRole: authorRole || "Contributor",
        authorAvatar: authorAvatar || "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
        date,
        readTime,
        commentsCount: 0,
        archiveMonth: new Date(date).toLocaleString("default", { month: "long", year: "numeric" }),
        tags: tags || [],
        sections: sections || [],
        content: content || "",
      },
    });

    return NextResponse.json({ success: true, data: newBlog });
  } catch (error: any) {
    console.error("Failed to create blog:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create blog post" },
      { status: 500 }
    );
  }
}
