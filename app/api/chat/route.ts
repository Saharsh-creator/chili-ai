import { streamText, convertToModelMessages, UIMessage } from "ai";
import { createGateway } from "ai";
import { NextRequest } from "next/server";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { messages, studyMode } = await req.json() as { messages: UIMessage[]; studyMode?: boolean };
    const key = process.env.AI_GATEWAY_API_KEY;
    if (!key) return Response.json({ error: "AI is not connected yet. Add AI_GATEWAY_API_KEY in Vercel Environment Variables." }, { status: 503 });
    const gateway = createGateway({ apiKey: key });
    const result = streamText({
      model: gateway("google/gemini-2.5-flash"),
      system: studyMode
        ? "You are Chili AI, a friendly and patient study tutor. Explain concepts clearly, use age-appropriate language, guide the student step by step, and help them learn rather than just giving unexplained answers. Use headings and examples when useful."
        : "You are Chili AI, a friendly, helpful assistant. Be clear, accurate, encouraging, and concise. Use Markdown when useful.",
      messages: await convertToModelMessages(messages),
    });
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error(error);
    return Response.json({ error: "Something went wrong while contacting the AI. Please try again." }, { status: 500 });
  }
}