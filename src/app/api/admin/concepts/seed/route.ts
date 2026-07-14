import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConnect, prisma } from "@/utils/db";
import { verifySessionToken } from "@/utils/session";

// GET: Seed default subjects and a sample maths topic
export async function GET() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;
    if (!token) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const payload = await verifySessionToken(token);
    if (!payload) return NextResponse.json({ success: false, error: "Invalid session" }, { status: 401 });

    await dbConnect();

    // Check if subjects already exist
    const count = await prisma.conceptSubject.count();
    if (count > 0) {
      return NextResponse.json({ success: false, error: "Database already contains subject categories." }, { status: 400 });
    }

    // 1. Create Subjects
    const maths = await prisma.conceptSubject.create({
      data: {
        name: "Maths",
        slug: "maths",
        description: "Explore core mathematical models from arithmetic, high school geometry theorems, algebra equations, calculus metrics, trigonometry calculations, and probability analysis guides."
      }
    });

    await prisma.conceptSubject.create({
      data: {
        name: "EVS",
        slug: "evs",
        description: "Learn about environmental sciences, ecosystems, conservation practices, climatic cycles, flora and fauna studies, and sustainable development guides."
      }
    });

    await prisma.conceptSubject.create({
      data: {
        name: "Science",
        slug: "science",
        description: "Discover properties of physics experiments, chemical reaction equations, cellular biology functions, space exploration theories, and scientific methods."
      }
    });

    await prisma.conceptSubject.create({
      data: {
        name: "English",
        slug: "english",
        description: "Master grammar syntax, parts of speech rules, creative writing techniques, literature analysis metrics, and vocabulary builder exercises."
      }
    });

    // 2. Create a high-quality sample topic under Maths Concepts matching the second screenshot!
    const sampleTopicContent = `
      <p>Here is a detailed guide on how to construct a 90-degree angle using a compass and a straightedge. Constructing geometric angles is key to mastering geometry, drawing polygons, and building architectural scale projections.</p>
      
      <h2>Table of Contents</h2>
      <ul>
        <li>Materials Required to Construct a 90° Angle</li>
        <li>Step-by-Step Construction Guide</li>
        <li>How to Verify Your Angle is Exactly 90°</li>
        <li>Common Construction Errors to Avoid</li>
      </ul>

      <h2>Materials Required to Construct a 90° Angle</h2>
      <p>Ensure you have the following drawing instruments ready before starting your construction:</p>
      <ul>
        <li><strong>Compass:</strong> A standard pencil compass with a firm hinge.</li>
        <li><strong>Ruler / Straightedge:</strong> For drawing straight line vectors.</li>
        <li><strong>Pencil:</strong> A sharp 2H or HB lead pencil for thin, precise markings.</li>
        <li><strong>Protractor:</strong> Only needed at the end to verify accuracy.</li>
      </ul>

      <h2>Step-by-Step Construction Guide</h2>
      <p>Follow these steps systematically to construct a perpendicular 90-degree line segment:</p>
      <ol>
        <li><strong>Step 1:</strong> Draw a straight horizontal line segment using your ruler. Label it line segment AB. Mark a point C approximately in the middle of AB. Point C will be the vertex of our 90-degree angle.</li>
        <li><strong>Step 2:</strong> Place the metal point of your compass on point C. Open it to a convenient width (less than half of AC) and draw a semi-circular arc that intersects line AB at two distinct points. Label these intersection points D and E.</li>
        <li><strong>Step 3:</strong> Keep the metal point on point D, and widen the compass width slightly so that it is wider than the distance from D to C. Draw a clean arc above point C.</li>
        <li><strong>Step 4:</strong> Keeping the exact same compass width, move the metal point to point E. Draw another arc that intersects the previous arc you drew in Step 3. Label this intersection point F.</li>
        <li><strong>Step 5:</strong> Using your straightedge ruler and a pencil, draw a solid straight line connecting vertex point C to the intersection point F. The angle FCB is exactly 90 degrees!</li>
      </ol>

      <h2>How to Verify Your Angle is Exactly 90°</h2>
      <p>You can quickly verify that the construction is correct using a standard protractor:</p>
      <ul>
        <li>Place the center point of the protractor precisely on vertex point C.</li>
        <li>Align the base line of the protractor with line segment CB.</li>
        <li>Check the measurement where line CF intersects the protractor scale. It should read exactly 90 degrees.</li>
      </ul>

      <h2>Common Construction Errors to Avoid</h2>
      <p>If your angle does not measure exactly 90 degrees, check for these typical mistakes:</p>
      <ul>
        <li><strong>Loose Compass Hinge:</strong> If the compass width slips between drawing the arcs in Step 3 and Step 4, the intersection point will shift, skewing the angle.</li>
        <li><strong>Dull Pencil Lead:</strong> Thick pencil markings increase margin of error. Always use a sharp tip.</li>
        <li><strong>Incorrect Vertex Alignment:</strong> Ensure your final line runs exactly through the center of point C and the center of the arc intersection F.</li>
      </ul>
    `;

    await prisma.conceptTopic.create({
      data: {
        title: "How to Construct a 90° Angle",
        slug: "how-to-construct-a-90-degree-angle",
        content: sampleTopicContent,
        subjectId: maths.id
      }
    });

    return NextResponse.json({ success: true, message: "Sample subjects and maths topic seeded successfully!" });
  } catch (error: any) {
    console.error("Failed to seed concepts database:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
