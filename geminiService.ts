import { GoogleGenAI } from '@google/genai';

export const generateSweetDescription = async (
  name: string,
  category: string
): Promise<string> => {
  if (!process.env.API_KEY) {
    console.warn('API key not found');
    return 'A tasty sweet loved by everyone.';
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const prompt = `Write a short and attractive description for a sweet named "${name}" under the category "${category}". Keep it simple and tasty sounding.`;

    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return result.text.trim();
  } catch (err) {
    console.error('AI error:', err);
    return 'A delicious sweet you will enjoy.';
  }
};
