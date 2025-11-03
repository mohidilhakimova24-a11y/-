
import { GoogleGenAI, Type } from "@google/genai";

// This file encapsulates the logic for interacting with the Gemini API.

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

interface WordProblemResponse {
  problem: string;
  answer: number;
}

/**
 * Generates a space-themed math word problem for kids.
 * @returns A promise that resolves to an object containing the problem and its answer.
 */
export async function generateWordProblem(): Promise<WordProblemResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Generate a simple, one-step space-themed math word problem for a 10-year-old involving addition or subtraction. The answer must be a single positive integer. For example: 'A spaceship has 15 fuel cells. It uses 7 cells on a mission. How many are left?'",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            problem: {
              type: Type.STRING,
              description: "The text of the word problem.",
            },
            answer: {
              type: Type.INTEGER,
              description: "The numerical answer to the problem.",
            },
          },
          required: ["problem", "answer"],
        },
        temperature: 1.0,
      },
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    
    // Basic validation
    if (typeof parsed.problem === 'string' && typeof parsed.answer === 'number') {
        return parsed as WordProblemResponse;
    } else {
        throw new Error("Invalid response format from Gemini API.");
    }

  } catch (error) {
    console.error("Error generating word problem with Gemini:", error);
    // Fallback to a predefined problem in case of an API error
    return {
      problem:
        "На борту корабля было 20 ящиков с провизией. Во время миссии астронавты использовали 8 ящиков. Сколько ящиков осталось? 📦",
      answer: 12,
    };
  }
}
