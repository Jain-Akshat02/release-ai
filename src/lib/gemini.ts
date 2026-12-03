import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not configured");
}

const ai = new GoogleGenAI({ apiKey });

interface GenerateContentParams {
  contentType: "song" | "film";
  topic: string;
  genre?: string;
  mood?: string;
}

export interface GeneratedContent {
  titles: string[];
  description: string;
  hashtags: string[];
  keywords: string[];
}

export async function generateContent({
  contentType,
  topic,
  genre,
  mood,
}: GenerateContentParams): Promise<GeneratedContent> {
  const prompt = `
    You are an expert YouTube SEO strategist and creative content writer.

    Generate YouTube metadata for the following release:

    Content Type: ${contentType}
    Topic: ${topic}
    Genre: ${genre || "Not specified"}
    Mood: ${mood || "Not specified"}

    Generate:
    1. Five catchy and engaging YouTube titles.
    2. An SEO-friendly YouTube description (100-150 words).
    3. Fifteen relevant hashtags.
    4. Ten SEO keywords.

    Make the titles engaging without using clickbait.

    Return the result as valid JSON with this structure:
    {
      "titles": ["title 1", "title 2"],
      "description": "description here",
      "hashtags": ["#hashtag1"],
      "keywords": ["keyword1"]
    }
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  const result = response.text;

  if (!result) {
    throw new Error("Gemini returned an empty response");
  }

  return JSON.parse(result) as GeneratedContent;
}