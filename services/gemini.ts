
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const SYSTEM_INSTRUCTION = `

`;

export async function chatWithGemini(history: Message[], userInput: string) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  const contents = history.map(msg => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }]
  }));

  // Add the current user input to contents if it's not already in history
  contents.push({
    role: 'user',
    parts: [{ text: userInput }]
  });

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents as any,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95
      }
    });

    const text = response.text || "I'm sorry, I couldn't process that request.";
    
    // Post-process to remove any asterisks that might have been included by mistake
    return text.replace(/\*/g, '');
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Unable to connect to the AI service. Please try again later.";
  }
}
