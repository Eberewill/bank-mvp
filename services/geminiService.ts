
import { GoogleGenAI, Type } from "@google/genai";
import { Transaction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getFinancialInsights(transactions: Transaction[]) {
  const transactionSummary = transactions.map(t => `${t.date}: ${t.description} (${t.amount} ${t.category})`).join('\n');

  const prompt = `Analyze these bank transactions and provide exactly 3 concise, actionable financial insights. Return them in JSON format.
  Transactions:
  ${transactionSummary}
  
  Format: An array of objects with 'title', 'message', and 'impact' (positive/neutral/negative).`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              message: { type: Type.STRING },
              impact: { type: Type.STRING, enum: ['positive', 'neutral', 'negative'] },
            },
            required: ["title", "message", "impact"],
          },
        },
      },
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return [];
  }
}

export async function chatWithAI(query: string, transactions: Transaction[]) {
  const context = transactions.slice(0, 10).map(t => `${t.description}: ${t.amount}`).join(', ');
  
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `You are Aura, an AI financial advisor. Context of recent transactions: ${context}. User asks: ${query}`,
    config: {
      systemInstruction: "Be helpful, professional, and concise. Don't give legal advice, only general financial observations based on the data provided.",
    },
  });

  return response.text;
}
