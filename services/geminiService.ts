
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';
import type { Source } from '../types';

// The API key MUST be obtained from the environment variable `process.env.API_KEY`
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface GeminiResponse {
  text: string;
  sources: Source[];
}

export const runQuery = async (userPrompt: string): Promise<GeminiResponse> => {
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: userPrompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }],
      },
    });

    const text = response.text;
    
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: Source[] = groundingChunks
      .filter((chunk: any) => chunk.web)
      .map((chunk: any) => ({
        uri: chunk.web.uri,
        title: chunk.web.title,
      }))
      .filter((source, index, self) => 
        index === self.findIndex((s) => s.uri === source.uri)
      );

    if (!text) {
        return { text: "I apologize, but I couldn't generate a response. The model returned empty content. Please try rephrasing your question.", sources: [] };
    }

    return { text, sources };

  } catch (error) {
    console.error("Gemini API call failed:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    return { 
      text: `Sorry, I encountered an error. Please try again.\n\n**Details:** ${errorMessage}`, 
      sources: [] 
    };
  }
};
