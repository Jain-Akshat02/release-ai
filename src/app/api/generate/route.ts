import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { generateContent } from "@/lib/gemini";

const generateSchema = z.object({
  contentType: z.enum(["song", "film"]),
  topic: z.string().trim().min(10, "Topic must contain at least 10 characters").max(1000),
  genre: z.string().optional(),
  mood: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body: unknown = await request.json();

    // Validate incoming request
    const validation = generateSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid input",
          details: validation.error.issues,
        },
        { status: 400 }
      );
    }

    const { contentType, topic, genre, mood } = validation.data;

    // Generate content using Gemini
    const result = await generateContent({
      contentType,
      topic,
      genre,
      mood,
    });

    return NextResponse.json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("Generation error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate content. Please try again.",
      },
      { status: 500 }
    );
  }
}