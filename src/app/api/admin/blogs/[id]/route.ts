import { NextResponse } from "next/server";
import { dbConnect, prisma } from "@/utils/db";
import { slugify } from "@/utils/slugify";

async function findBlog(id: string) {
  const numericId = parseInt(id, 10);
  if (!isNaN(numericId)) {
    return await prisma.blog.findUnique({
      where: { id: numericId },
    });
  }
  return null;
}

// PUT: Update a blog post
export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const blog = await findBlog(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, error: "Blog post not found" },
        { status: 404 }
      );
    }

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

    const updateData: any = {};
    if (title !== undefined) {
      updateData.title = title;
      // If title changes, update the slug (make sure it remains unique)
      let generatedSlug = slugify(title);
      let slugExists = await prisma.blog.findFirst({
        where: {
          slug: generatedSlug,
          id: { not: blog.id },
        },
      });
      let counter = 1;
      while (slugExists) {
        generatedSlug = `${slugify(title)}-${counter}`;
        slugExists = await prisma.blog.findFirst({
          where: {
            slug: generatedSlug,
            id: { not: blog.id },
          },
        });
        counter++;
      }
      updateData.slug = generatedSlug;
    }
    if (excerpt !== undefined) updateData.excerpt = excerpt;
    if (category !== undefined) updateData.category = category;
    if (image !== undefined) updateData.image = image;
    if (author !== undefined) updateData.author = author;
    if (authorRole !== undefined) updateData.authorRole = authorRole;
    if (authorAvatar !== undefined) updateData.authorAvatar = authorAvatar;
    if (date !== undefined) {
      updateData.date = date;
      updateData.archiveMonth = new Date(date).toLocaleString("default", { month: "long", year: "numeric" });
    }
    if (readTime !== undefined) updateData.readTime = readTime;
    if (tags !== undefined) updateData.tags = tags;
    if (sections !== undefined) updateData.sections = sections;
    if (content !== undefined) updateData.content = content;

    const updatedBlog = await prisma.blog.update({
      where: { id: blog.id },
      data: updateData,
    });

    return NextResponse.json({ success: true, data: updatedBlog });
  } catch (error: any) {
    console.error("Failed to update blog:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to update blog post" },
      { status: 500 }
    );
  }
}

// DELETE: Delete a blog post
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await dbConnect();
    const { id } = await params;
    const blog = await findBlog(id);

    if (!blog) {
      return NextResponse.json(
        { success: false, error: "Blog post not found" },
        { status: 404 }
      );
    }

    await prisma.blog.delete({
      where: { id: blog.id },
    });

    return NextResponse.json({ success: true, message: "Blog post deleted successfully" });
  } catch (error: any) {
    console.error("Failed to delete blog:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete blog post" },
      { status: 500 }
    );
  }
}
