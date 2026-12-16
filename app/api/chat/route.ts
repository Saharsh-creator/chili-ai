
import { streamText, convertToModelMessages, UIMessage, gateway } from "ai";
import { NextRequest } from "next/server";

export const maxDuration = 30;

export async function POST(req: NextRequest) {
  try {
    const { messages, studyMode } = await req.json() as {
      messages: UIMessage[];
      studyMode?: boolean;
    };

    const result = streamText({
      model: gateway("google/gemini-2.5-flash"),
      system: studyMode
        ? "You are Chili AI, a friendly and patient study tutor. Explain concepts clearly, use age-appropriate language, guide the student step by step, and help the student learn."
        : "You are Chili AI, a friendly and helpful assistant. Be clear, accurate, encouraging, and concise. Use Markdown when useful.",
      messages: await convertToModelMessages(messages),
    });

    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error("Chili AI error:", error);
    return Response.json(
      { error: "Chili AI couldn't connect. Please try again." },
      { status: 500 }
    );
  }
}
