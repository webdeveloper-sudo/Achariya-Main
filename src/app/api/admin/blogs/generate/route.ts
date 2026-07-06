import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const apiKey = process.env.GOOGLE_AI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { success: false, error: "Gemini API Key (GOOGLE_AI_API_KEY) is not configured in .env." },
        { status: 500 }
      );
    }

    const { prompt, category, tags } = await request.json();

    if (!prompt) {
      return NextResponse.json(
        { success: false, error: "Prompt is required to generate blog." },
        { status: 400 }
      );
    }

    const promptText = `Generate a high-quality educational blog post about the topic: "${prompt}".
Category: "${category}".
Suggested Tags: ${tags && tags.length > 0 ? JSON.stringify(tags) : '["Education", "Learning"]'}.

Please construct:
1. An engaging Title.
2. A short, compelling Excerpt (short description, 1-2 sentences).
3. A realistic Read Time (e.g. "5 min read").
4. A list of 3-5 relevant Tags.
5. The main Blog Content in clean HTML format. Use standard HTML tags like <h3> for subheadings, <p> for paragraphs, <strong> for emphasis, <ul>/<li> for lists, and <blockquote> for quotes. Avoid markdown block styling (like \`\`\`html) inside the HTML output, just return raw clean HTML elements.`;

    const modelsToTry = [
      "gemini-2.5-flash",
      "gemini-1.5-flash",
      "gemini-1.5-pro",
      "gemini-pro"
    ];

    let lastError: string = "";
    let generatedData: any = null;

    for (const model of modelsToTry) {
      try {
        console.log(`Attempting blog generation using model: ${model}`);
        // Attempt with responseSchema
        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              contents: [
                {
                  parts: [
                    {
                      text: promptText,
                    },
                  ],
                },
              ],
              generationConfig: {
                responseMimeType: "application/json",
                responseSchema: {
                  type: "OBJECT",
                  properties: {
                    title: { type: "STRING" },
                    excerpt: { type: "STRING" },
                    readTime: { type: "STRING" },
                    tags: { type: "ARRAY", items: { type: "STRING" } },
                    content: {
                      type: "STRING",
                      description: "Blog content structured in clean HTML format using <p>, <h3>, <ul>, <li>, <strong>, <blockquote> tags.",
                    },
                  },
                  required: ["title", "excerpt", "readTime", "tags", "content"],
                },
              },
            }),
          }
        );

        if (!response.ok) {
          const errorText = await response.text();
          console.warn(`Model ${model} with schema failed:`, errorText);
          
          // Let's try the same model WITHOUT responseSchema (fallback for older model formats)
          console.log(`Retrying model ${model} without responseSchema...`);
          const retryResponse = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                contents: [
                  {
                    parts: [
                      {
                        text: promptText + "\nIMPORTANT: You must format your response as a valid JSON object matching this structure exactly: { \"title\": \"...\", \"excerpt\": \"...\", \"readTime\": \"...\", \"tags\": [\"...\"], \"content\": \"HTML formatted content\" }",
                      },
                    ],
                  },
                ],
                generationConfig: {
                  responseMimeType: "application/json",
                },
              }),
            }
          );

          if (!retryResponse.ok) {
            const retryErrorText = await retryResponse.text();
            lastError = `Model ${model} failed: ${retryErrorText}`;
            continue; // try next model
          }

          const retryResult = await retryResponse.json();
          const text = retryResult.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            generatedData = JSON.parse(text);
            break; // Success!
          }
          continue;
        }

        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          generatedData = JSON.parse(text);
          break; // Success!
        }
      } catch (err: any) {
        console.warn(`Exception using model ${model}:`, err.message);
        lastError = err.message;
      }
    }

    if (!generatedData) {
      return NextResponse.json(
        { success: false, error: lastError || "All Gemini API models failed to generate content." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      data: generatedData,
    });
  } catch (error: any) {
    console.error("Failed to generate blog:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to generate blog content." },
      { status: 500 }
    );
  }
}
