import { GoogleGenAI } from "@google/genai";
import { FLOWIN_BMC_DATA } from "../constants";

// Helper to format the BMC context for the AI
const getContextString = () => {
  return `
    You are an expert Business Consultant and Product Manager for "Flowin CRM", a WhatsApp-first CRM designed specifically for the Algerian market.
    
    Here is the current Business Model Canvas data:
    ${JSON.stringify(FLOWIN_BMC_DATA, null, 2)}
    
    The user is looking at a visual representation of this canvas.
    Your goal is to help them refine the strategy, identify risks, or suggest creative marketing angles based on this data.
    Keep answers concise, actionable, and formatted nicely.
    
    Key Context:
    - Target: Algerian SMEs, Freelancers.
    - Pain points: COD returns, Message overload.
    - Unique Selling Prop: Voice-to-text, AR/FR templates, "Older Mode".
  `;
};

export const sendMessageToGemini = async (userMessage: string, history: {role: string, parts: {text: string}[]}[] = []): Promise<string> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });
    
    // We use generateContent with system instruction to simulate a chat with context
    // Ideally, we would use the chat API, but for a single-turn helper or simple history, this works well with the new SDK.
    
    const systemInstruction = getContextString();

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: `System Context: ${systemInstruction}` }] },
        ...history,
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        thinkingConfig: { thinkingBudget: 0 } // Speed over deep thought for UI chat
      }
    });

    return response.text || "I couldn't generate a response. Please try again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error connecting to AI Assistant. Please check your API key.";
  }
};