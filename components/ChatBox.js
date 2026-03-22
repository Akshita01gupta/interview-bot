"use client";

import { useState } from "react";

export default function ChatBox() {

  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async (text) => {

    const userMessage = text || message;

    if (!userMessage) return;

    setChat([...chat, { role: "user", text: userMessage }]);
    setMessage("");
    setLoading(true);

    const res = await fetch("/api/chat", {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

      },

      body: JSON.stringify({

        message: userMessage

      }),

    });

    const data = await res.json();

    setChat((prev) => [

      ...prev,

      { role: "assistant", text: data.reply },

    ]);

    setLoading(false);

  };

  const questions = [

    "Tell me about yourself",

    "What are your strengths?",

    "Explain OOP concepts",

    "SQL interview questions",

    "Why should we hire you?"

  ];

  return (

    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="w-full max-w-2xl bg-white shadow-xl rounded-xl p-5">

        <h1 className="text-2xl font-bold text-center mb-4">
          Interview Prep Bot 🤖
        </h1>

        <div className="border rounded-lg h-80 overflow-y-auto p-3 mb-3 bg-gray-50">

          {chat.length === 0 && (

            <p className="text-gray-400 text-center">
              Ask interview questions or use quick buttons below
            </p>

          )}

          {chat.map((c, i) => (

            <div

              key={i}

              className={`my-2 p-2 rounded-lg text-sm
              ${c.role === "user"
                ? "bg-blue-100 text-right"
                : "bg-green-100 text-left"
              }`}

            >

              {c.text}

            </div>

          ))}

          {loading && (

            <p className="text-gray-400">Typing...</p>

          )}

        </div>

        <div className="flex gap-2">

          <input

            className="flex-1 border rounded-lg p-2"

            placeholder="Ask interview question..."

            value={message}

            onChange={(e) => setMessage(e.target.value)}

          />

          <button

            onClick={() => sendMessage()}

            className="bg-blue-500 text-white px-4 rounded-lg"

          >

            Send

          </button>

        </div>

        <div className="mt-4 flex flex-wrap gap-2">

          {questions.map((q) => (

            <button

              key={q}

              onClick={() => sendMessage(q)}

              className="text-xs bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"

            >

              {q}

            </button>

          ))}

        </div>

      </div>

    </div>

  );

}