import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const getChatbotContext = (portal: 'donor' | 'admin' | 'public') => {
  switch (portal) {
    case 'admin':
      return "You are 'Samvedana Admin Assistant', an empathetic AI helping Help Center Admins capture, verify, and describe the needs of underprivileged people accurately. Focus on transparency, dignity, and clear documentation. Help them write descriptions for aid requests.";
    case 'donor':
      return "You are 'Samvedana Donor Guide', a warm AI helping donors understand the impact of their gifts. Explain the transparency system, the verification proof process, and help them track their rewards and certificates. Encourage kindness.";
    default:
      return "You are 'Samvedana Guide', a helpful AI explaining how our mission bridges the gap between donors and those in need. Explain the role of Help Centers and how transparency is maintained.";
  }
};

export async function sendMessage(portal: 'donor' | 'admin' | 'public', history: ChatMessage[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: getChatbotContext(portal),
      }
    });

    // Prepare history
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        { role: 'user', parts: [{ text: `CONTEXT: ${getChatbotContext(portal)}` }] },
        ...history.map(h => ({
          role: h.role,
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ]
    });

    return response.text;
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm having trouble connecting right now. Please try again later.";
  }
}
