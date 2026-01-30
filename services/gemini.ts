
import { GoogleGenAI, Type } from "@google/genai";

// Fix: Use process.env.API_KEY directly within the function to ensure the most up-to-date key is used
export const analyzeWasteImage = async (base64Image: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Analyze this image of plastic waste. Identify the type of plastic (PET, HDPE, LDPE, PP, PS, or OTHER), estimate its recycling grade (Grade A, Grade B, or Recycled), and its estimated market value in USD for a 1kg sample based on common recycling market rates.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          { inlineData: { data: base64Image, mimeType: 'image/jpeg' } },
          { text: prompt }
        ]
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            identifiedType: { type: Type.STRING, description: 'PET, HDPE, LDPE, PP, PS, or OTHER' },
            quality: { type: Type.STRING, description: 'Grade A, Grade B, or Recycled' },
            estimatedValue: { type: Type.NUMBER, description: 'Value in USD per kg' },
            confidence: { type: Type.NUMBER, description: 'Confidence score between 0 and 1' }
          },
          required: ['identifiedType', 'quality', 'estimatedValue', 'confidence']
        }
      }
    });

    // Fix: Access .text property directly (it is not a method)
    return JSON.parse(response.text || '{}');
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
