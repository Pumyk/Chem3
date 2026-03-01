import { GoogleGenAI, Type } from "@google/genai";
import { Question, Difficulty } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const difficultyPrompts: Record<Difficulty, string> = {
  hard: "Create a challenging quiz for advanced students. Avoid simple recall questions. Focus on application and analysis.",
  expert: "Create an expert-level quiz. Questions should require deep understanding, synthesis of multiple concepts, and critical thinking. Include edge cases and nuanced scenarios.",
  master: "Create a master-level quiz. Questions should be extremely difficult, suitable for top professionals in the field. Focus on complex problem-solving, theoretical depth, and obscure but important details."
};

export async function generateQuiz(topic: string, difficulty: Difficulty): Promise<Question[]> {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Generate 25 multiple choice questions about the topic: "${topic}".
    
    Difficulty Level: ${difficulty.toUpperCase()}
    ${difficultyPrompts[difficulty]}
    
    Requirements:
    1. Exactly 25 questions.
    2. Each question must have 4 options.
    3. Questions should not be verbatim copies from common sources but original formulations testing the same concepts.
    4. Provide a clear explanation for the correct answer.
    
    Return the response as a JSON array of question objects.
  `;

  const response = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            text: { type: Type.STRING },
            options: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            correctAnswerIndex: { type: Type.INTEGER },
            explanation: { type: Type.STRING }
          },
          required: ["id", "text", "options", "correctAnswerIndex", "explanation"]
        }
      }
    }
  });

  if (!response.text) {
    throw new Error("Failed to generate quiz content");
  }

  try {
    const questions = JSON.parse(response.text) as Question[];
    // Ensure we have exactly 25 questions, or at least handle it gracefully
    return questions;
  } catch (error) {
    console.error("Failed to parse quiz JSON", error);
    throw new Error("Invalid response format from AI");
  }
}
