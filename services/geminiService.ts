import { GoogleGenAI } from "@google/genai";

// Initialize Gemini Client
// Note: In a real production app, ensure API_KEY is handled securely via proxy.
// Here we use process.env.API_KEY as requested.
const apiKey = process.env.API_KEY || ''; 
const ai = new GoogleGenAI({ apiKey });

export const getTechInsight = async (topic: string): Promise<string> => {
  if (!apiKey) {
    return "API Key manquante. Impossible de générer l'insight IA.";
  }

  try {
    const model = "gemini-3-flash-preview";
    const prompt = `
      Tu es un expert technologique futuriste en 2026.
      Génère une analyse "Flash Insight" très courte (max 2 phrases) et visionnaire sur le sujet suivant : "${topic}".
      Le ton doit être professionnel, perspicace et orienté vers l'impact futur.
      Réponds en Français.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingBudget: 0 }, // Disable thinking for faster simple responses
        temperature: 0.7,
      }
    });

    return response.text || "Analyse indisponible pour le moment.";
  } catch (error) {
    console.error("Erreur Gemini:", error);
    return "Le système neuronal est temporairement inaccessible.";
  }
};