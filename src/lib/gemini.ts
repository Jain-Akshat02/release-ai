import { GoogleGenAI } from "@google/genai";
import type { GenerateContentParams, GeneratedContent } from "@/types/index";
const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is not configured");
}

const ai = new GoogleGenAI({ apiKey });

export async function generateContent({
  contentType,
  topic,
  genre,
  mood,
}: GenerateContentParams): Promise<GeneratedContent> {
  const prompt = `
    You are a seasoned YouTube creator and SEO strategist who has spent years growing channels. You write the way real people talk: warm, curious, a little personal. You understand search intent, but you never let SEO make your writing sound mechanical.

Generate YouTube metadata for the following release:

Content Type: ${contentType}
Topic: ${topic}
Genre: ${genre || "Not specified"}
Mood: ${mood || "Not specified"}

Before writing, silently consider:
- Who is the viewer, and what feeling are they hoping to get from this video (curiosity, comfort, excitement, nostalgia, motivation)?
- What is the single most emotionally compelling angle of this topic?
- If a friend were recommending this video, how would they describe it in one breath?

Then generate:

1. TITLES (exactly 5)
- Each title should spark a real emotion or curiosity: wonder, nostalgia, tension, hope, surprise, or the feeling of "this is for me."
- Give each title a different angle: one story-driven, one question-based, one emotional, one benefit-focused, one intriguing or mysterious.
- Keep them under 70 characters, with the main keyword near the front where it fits naturally.
- No clickbait: no fake urgency, no ALL CAPS shouting, no misleading promises, no "You WON'T BELIEVE...". The title must honestly reflect the content.
- Avoid stiff phrases like "Ultimate Guide", "Everything You Need to Know", or "In-Depth Analysis" unless truly fitting.

2. DESCRIPTION (100-150 words)
- Open with a hook of one or two sentences that makes the viewer feel something, placing the main keyword naturally within the first line.
- Write in a conversational, first-person-friendly voice, as if talking to one viewer rather than an audience.
- Reflect the mood (${mood || "the natural feel of the topic"}) in the rhythm and word choice.
- Weave in relevant keywords naturally; never stuff them.
- End with a warm, genuine invitation to like, subscribe, or share your thoughts in the comments. It should sound like you actually want to hear from them, not like a template.
- No corporate language, no robotic filler such as "In this video, we will explore...". Vary sentence length and keep it human.

3. HASHTAGS (exactly 15)
- A mix of broad (high-reach), niche (topic-specific), and mood/genre-based tags.
- Every hashtag starts with # and has no spaces. Use camelCase for multi-word tags.
- No spam, no unrelated trending tags.

4. KEYWORDS (exactly 10)
- Mix short-tail and long-tail phrases that real people would actually type into YouTube search.
- Include a few that capture the emotion or mood of the content, not just the topic.
- All lowercase, no hashtags.

Tone rules for everything you write:
- Sound like a passionate human who cares about this topic, not an AI assistant.
- Prefer concrete, vivid wording over generic adjectives like "amazing", "awesome", or "incredible".
- Be sincere. Do not exaggerate or overpromise.

Return ONLY valid JSON, with no markdown fences, no commentary, and no text before or after it, in exactly this structure:
{
  "titles": ["title 1", "title 2", "title 3", "title 4", "title 5"],
  "description": "description here",
  "hashtags": ["#hashtag1", "#hashtag2"],
  "keywords": ["keyword1", "keyword2"]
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