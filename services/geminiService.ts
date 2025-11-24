
import { GoogleGenAI } from "@google/genai";

// The API key is expected to be available in the environment variables.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real application, this should be handled more gracefully,
  // perhaps by showing a message in the UI. For this example, we log an error.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });
const modelName = 'gemini-2.5-flash';

export const summarizeText = async (text: string): Promise<string> => {
  if (!text.trim()) {
    return "Please provide some text to summarize.";
  }

  if (!API_KEY) {
    return "An error occurred: API key is not configured.";
  }

  try {
    const prompt = `Please provide a concise and easy-to-read summary of the following text. Focus on the key points and main ideas:\n\n---\n\n${text}`;

    const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
    });

    if (response.text) {
        return response.text;
    } else {
        return "Could not generate a summary. The model returned an empty response.";
    }

  } catch (error) {
    console.error("Error summarizing text with Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred: ${error.message}`;
    }
    return "An unexpected error occurred while summarizing the text.";
  }
};
