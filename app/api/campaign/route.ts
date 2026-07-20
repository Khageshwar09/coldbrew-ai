import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      goal,
      industry,
      persona,
      tone,
      product,
      cta,
    } = body;

    const prompt = `
You are an expert B2B outbound sales copywriter.

Create a complete outreach campaign.

Campaign Goal: ${goal}
Industry: ${industry}
Target Persona: ${persona}
Tone: ${tone}
Product: ${product}
Call To Action: ${cta}

Return ONLY valid JSON.

Structure:

{
  "subjectLines":[
    "...",
    "...",
    "...",
    "...",
    "..."
  ],

  "coldEmail":"...",

  "followUps":[
    "...",
    "...",
    "..."
  ],

  "linkedin":"...",

  "sms":"...",

  "ctaSuggestions":[
    "...",
    "...",
    "...",
    "...",
    "..."
  ],

  "campaignScore":92
}
`;
const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      temperature: 0.7,
      response_format: {
        type: "json_object",
      },
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const content =
      completion.choices[0]?.message?.content || "{}";

    const campaign = JSON.parse(content);

    return NextResponse.json({
      success: true,
      campaign,
    });

  } catch (error) {
    console.error("Campaign Generation Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to generate campaign.",
      },
      {
        status: 500,
      }
    );
  }
}