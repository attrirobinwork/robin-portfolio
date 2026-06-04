// import { NextResponse } from "next/server";
// import { portfolioContext } from "@/app/src/data/portfolioContext"; 
// import {openai} from "@/app/src/lib/openai";

// export async function POST(req: Request) {

//   try{

//     const body = await req.json();
//     const { message } = body;

//     const completion = await openai.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [
//         { role: "system", content: portfolioContext },
//         { role: "user", content: message },
//       ],
//       temperature: 0.3,
//       max_tokens: 200,
//     });

//     const reply =
//     completion.choices[0]?.message?.content ||
//     "Sorry, I couldn't answer that.";

//     return NextResponse.json({
//       reply,
//     });

//   }catch(error){
//     console.error("Error in chat API:", error);
//     return NextResponse.json({ error: "An error occurred while processing your request." }, { status: 500 });
//   }

// }

import { model } from "@/app/src/lib/gemini";
import { portfolioContext } from "@/app/src/data/portfolioContext";

export async function POST(req: Request) {
  const { message } = await req.json();

  const prompt = `
${portfolioContext}

User Question:
${message}

Answer:
`;

const result = await model.generateContent(prompt);

  return Response.json({
    reply: result.response.text(),
  });
}