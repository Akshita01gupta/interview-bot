import { NextResponse } from "next/server";

export async function POST(req) {
  const { message } = await req.json();

  try {

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",

        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",

          messages: [
            {
              role: "system",

              content: `
You are an AI assistant and Interview Preparation Coach.

Rules:
- If question is interview related → give structured professional answer
- If question is general → respond normally
- Keep answers concise
- Give examples when useful
`
            },

            {
              role: "user",
              content: message
            }
          ]
        })

      }
    );

    const data = await response.json();

    const reply =
      data?.choices?.[0]?.message?.content ||
      "No response from AI";

    return NextResponse.json({ reply });

  } catch (error) {

    console.error(error);

    return NextResponse.json(
      { reply: "Error connecting AI" },
      { status: 500 }
    );

  }
}