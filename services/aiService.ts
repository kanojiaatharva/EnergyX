
import { GoogleGenAI } from "@google/genai";
import { EnergyRecord } from "../types";

export const getAiRecommendations = async (records: EnergyRecord[]): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const dataSummary = records.map(r => `${r.deviceName} in ${r.building}: ${r.consumption}kWh (${r.status})`).join(', ');

  const prompt = `
    Analyze this energy consumption data for a small institution: ${dataSummary}.
    Provide 3-4 actionable recommendations to reduce wastage and improve efficiency.
    Keep the tone professional and helpful. Use Markdown for formatting.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text || "Unable to generate recommendations at this time.";
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return "The AI analyzer is currently offline. Please check your network or API key.";
  }
};
