import { NextResponse } from "next/server";

export async function POST(req) {
  const { message } = await req.json();

  try {

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {

      method: "POST",

      headers: {

        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,

        "Content-Type": "application/json",

      },

      body: JSON.stringify({

        model: "openai/gpt-3.5-turbo",

        messages: [

          {

            role: "system",

            content: `
            You are a professional Interview Preparation Coach for freshers applying for Software Developer roles.

            Guidelines:
          - Give structured answers
          - Keep answers clear and concise
          - Include example when helpful
          - Keep tone confident and professional

            Example questions:
            Tell me about yourself
            What are your strengths?
            Explain OOP concepts
            SQL interview questions
            Why should we hire you?

            Always give practical interview-ready answers.
            `

          },

          {

            role: "user",

            content: message

          }

        ]

      })

    });

    const data = await response.json();

    console.log(data);

    const reply =

      data?.choices?.[0]?.message?.content ||

      "No response from AI";

    return NextResponse.json({ reply });

  }

  catch (error) {

    console.error(error);

    return NextResponse.json(

      { reply: "Error connecting AI" },

      { status: 500 }

    );

  }

}