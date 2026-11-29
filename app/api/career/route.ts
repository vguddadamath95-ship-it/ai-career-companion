import { NextResponse } from "next/server";
import { ai } from "@/lib/gemini";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const prompt = `
Student Profile:
Name: ${body.name}
Education: ${body.education}
Year: ${body.year}
Skills: ${body.skills}
Interests: ${body.interests}
Career Goal: ${body.careerGoal}

Please provide:

1. Top 3 Career Recommendations
2. Skill Gap Analysis
3. 3-Month Learning Roadmap
4. Recommended Projects

Format the response clearly with headings.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    return NextResponse.json({
      result: response.text,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json({
      result:
        "AI service is currently busy. Please try again in a few minutes.",
    });
  }
}
