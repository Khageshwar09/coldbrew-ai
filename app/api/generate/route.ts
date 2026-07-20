import { NextResponse } from "next/server";
import { groq } from "@/lib/groq";

export async function GET() {
  return NextResponse.json({
    message: "Groq API Ready",
  });
}

export async function POST(req: Request) {
  try {
    const {
      prospectName,
      company,
      jobTitle,
      website,
      linkedin,
      tone,
      length,
      prompt,
    } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content:
            "You are an expert AI copywriter. Generate highly personalized cold emails. Return only the email without explanations.",
        },
        {
          role: "user",
          content: `
Prospect Name: ${prospectName}
Company: ${company}
Job Title: ${jobTitle}
Website: ${website}
LinkedIn: ${linkedin}

Tone: ${tone}
Length: ${length}

Task:
${prompt}
`,
        },
      ],
      temperature: 0.7,
      max_completion_tokens: 800,
    });

    return NextResponse.json({
      success: true,
      email: completion.choices[0].message.content,
    });
  } catch (error: any) {
    console.error("Groq Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: error?.message || "Failed to generate email.",
      },
      {
        status: 500,
      }
    );
  }
}