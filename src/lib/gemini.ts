import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenAI({ apiKey: apiKey || "" });

export const model = "gemini-3-flash-preview";

export async function analyzeJobMatch(resumeText: string, jobDescription: string) {
  const prompt = `
    Analyze the following resume against the job description.
    Provide a match score (0-100), a list of missing keywords, and 3 specific AI mentorship tips.
    
    Resume:
    ${resumeText}
    
    Job Description:
    ${jobDescription}
    
    Return the response in JSON format:
    {
      "score": number,
      "missingKeywords": string[],
      "tips": {
        "resumeStrategy": string,
        "interviewAngle": string,
        "upskillPath": string
      },
      "strengths": string[],
      "improvements": string[]
    }
  `;

  const response = await genAI.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text || "{}");
}

export async function getInterviewQuestions(role: string) {
  const prompt = `
    Generate 5 common interview questions for a ${role} position.
    Include a mix of behavioral and technical questions.
    
    Return the response in JSON format:
    {
      "questions": [
        {
          "id": string,
          "text": string,
          "type": "Behavioral" | "Technical" | "General",
          "priority": "High" | "Medium" | "Low"
        }
      ]
    }
  `;

  const response = await genAI.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  return JSON.parse(response.text || "{}");
}
