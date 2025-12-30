
import { GoogleGenAI } from "@google/genai";

export const getDailyHoroscope = async (sign: string): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an expert Vedic astrologer. Provide a comprehensive, spiritual, and encouraging daily horoscope for the zodiac sign ${sign}. 
      Include specific sections for:
      1. General Outlook
      2. Career & Finance
      3. Love & Relationships
      4. Health & Wellness
      
      Use a tone that is premium, calm, and trustworthy.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text || "The stars are currently silent. Please try again later.";
  } catch (error) {
    console.error("Error fetching horoscope:", error);
    return "The cosmic connection was interrupted. Please ensure your intentions are clear and try again.";
  }
};
