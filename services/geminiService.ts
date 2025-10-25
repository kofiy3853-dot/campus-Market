
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully, but for this context, an error is fine.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const generateDescription = async (productTitle: string): Promise<string> => {
  if (!API_KEY) {
    return "AI service is unavailable. Please configure the API Key.";
  }

  try {
    const prompt = `Generate a compelling, short, and friendly product description for a university student marketplace. The product is: "${productTitle}". Highlight its condition and potential benefits for a student. Keep the description to 2-3 sentences.`;

    // Fix: Correctly call the generateContent method with a string prompt.
    const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    // Access the text from the response and provide a fallback if it's empty.
    const description = response.text.trim();
    return description || "Could not generate a description.";
  } catch (error) {
    console.error("Error generating description with Gemini:", error);
    throw new Error("Failed to generate AI description. Please try again.");
  }
};
