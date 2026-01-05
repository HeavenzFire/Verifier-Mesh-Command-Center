
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateAdvocateBriefing(metadataText: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        Analyze the following technical metadata for a Child Safety Mesh system. 
        Your goal is to provide a "Briefing for Advocates" - explain what this means for actual child protection.
        Keep it professional, high-urgency, and actionable. 
        Focus on how ALICE, LUMOS, ECHO, and NEXUS work together as a "Verifier".
        
        METADATA:
        ${metadataText}
      `,
      config: {
        systemInstruction: "You are a world-class security strategist and child welfare advocate. Your tone is technical but deeply humane. You translate complex causality anchors and ethics manifolds into real-world safety outcomes.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Briefing Error:", error);
    return "Unable to generate briefing at this time. Mesh integrity remains stable.";
  }
}

export async function analyzeSpecificCase(caseData: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this safety case from the Verifier Mesh: ${caseData}. Provide a risk assessment summary.`,
    });
    return response.text;
  } catch (error) {
    return "Case analysis offline.";
  }
}
