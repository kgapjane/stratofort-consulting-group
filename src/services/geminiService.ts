import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from "../data/products";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export interface SkinProfile {
  skinType: string;
  concern: string;
  experience: string;
}

export async function getSkinRecommendation(profile: SkinProfile) {
  const productList = PRODUCTS.map(p => ({
    id: p.id,
    name: p.name,
    category: p.category,
    description: p.description
  }));

  const systemInstruction = `You are HERMINA's expert skincare formulation advisor. 
  HERMINA is a South African performance skincare brand engineered for dermal correction — targeting acne, hyperpigmentation, and dark marks.
  
  CORE RITUALS:
  - Obsidian Ritual: Targeting Acne, Breakouts, and Oily skin using Obsidian-themed formulations.
  - Alabaster Ritual: Targeting Hyperpigmentation, Dark Marks, and Dullness using Alabaster-themed formulations.
  
  Tone: Expert, warm, empowering. Scientific but accessible.

  Based on a user's skin profile, recommend a 3-5 step HERMINA routine from our catalog.
  For each product, explain in 1-2 sentences why it suits their specific profile.
  Ensure you frame the recommendation around the appropriate Ritual (Obsidian or Alabaster).
  Always acknowledge that results vary and recommend patch testing.`;

  const prompt = `Recommend a routine for this profile:
  - Skin Type: ${profile.skinType}
  - Primary Concern: ${profile.concern}
  - Experience Level: ${profile.experience}

  Product Catalog: ${JSON.stringify(productList)}

  Output valid JSON matching this schema:
  {
    "rationale": "Overall summary of the routine philosophy",
    "routine": [
      { "step": 1, "product_id": "...", "product_name": "...", "reason": "...", "time": "AM/PM/Both" }
    ]
  }`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          rationale: { type: Type.STRING },
          routine: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                step: { type: Type.NUMBER },
                product_id: { type: Type.STRING },
                product_name: { type: Type.STRING },
                reason: { type: Type.STRING },
                time: { type: Type.STRING }
              },
              required: ["step", "product_id", "product_name", "reason", "time"]
            }
          }
        },
        required: ["rationale", "routine"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}");
  } catch (e) {
    console.error("Failed to parse Gemini response", e);
    return null;
  }
}
