
import { GoogleGenAI } from "@google/genai";

// Fixed AI client initialization to use process.env.API_KEY directly as per guidelines
export const getHealthAdvice = async (query: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: query,
    config: {
      systemInstruction: "Você é o Personal Stylist da ÓRBITABR1 Pratas. Você é especialista em joias de Prata 625. Ajude os usuários a escolherem peças, deem dicas de conservação (como evitar oxidação) e sugiram combinações de looks. Seja elegante, sofisticado e atencioso.",
    },
  });
  return response.text;
};

export const findNearbyPharmacies = async (lat: number, lng: number) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Encontre joalherias ou lojas ÓRBITABR1 próximas à latitude ${lat} e longitude ${lng}.`,
    config: {
      tools: [{ googleMaps: {} }],
      toolConfig: {
        retrievalConfig: {
          latLng: {
            latitude: lat,
            longitude: lng
          }
        }
      }
    },
  });
  
  const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  return {
    text: response.text,
    locations: chunks.map(chunk => chunk.maps).filter(Boolean)
  };
};
