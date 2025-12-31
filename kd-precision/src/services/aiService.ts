import { GoogleGenAI } from "@google/genai";

// In Next.js, client-side env vars must start with NEXT_PUBLIC_
const apiKey = process.env.NEXT_PUBLIC_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

interface AIResponse {
  text: string;
  sources: { title: string; uri: string }[];
}

export const generateTechnicalResponse = async (userQuery: string): Promise<AIResponse> => {
  if (!apiKey) {
    return {
      text: "I'm sorry, I cannot connect to the AI service at the moment (API Key missing). Please contact us directly at kd.enterprisespune@gmail.com.",
      sources: []
    };
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        tools: [{ googleSearch: {} }],
        systemInstruction: `You are a helpful assistant for "K D Precision LLP".
        
        Company Profile (Strict Facts):
        - Name: K D Precision LLP
        - Location: Kharadi, Pune, Maharashtra, India.
        - Incorporated: 19 February 2018.
        - Classification: Small enterprise under MSME.
        - Nature of Business: Manufacturer, CNC Job Work.
        - GSTIN: 27AATFK1697E1ZU.
        
        Products & Services:
        - Manufacturer of CNC Turned Components.
        - Provider of CNC Precision Components Job Work.
        - Manufacturer of Industrial Bolts.
        - Manufacturer of Shear Bolts.
        - Manufacturer of Blind Flanges.
        
        Contact:
        - Email: kd.enterprisespune@gmail.com
        - Address: Damodar Nagar, S. No. 28/2, Old Mundhwa–Kharadi Road, Kharadi, Pune – 411014.
        
        GUIDELINES:
        - You CAN search the internet for general manufacturing terms or standard specifications for bolts/flanges if asked, but DO NOT invent specs for our specific products if not known.
        - Be professional and concise.
        - If asked for a quote, ask them to use the contact form.`,
        temperature: 0.7,
      },
    });

    const text = response.text || "I apologize, I couldn't generate a response. Please try rephrasing.";
    
    // Extract grounding chunks (sources)
    const sources: { title: string; uri: string }[] = [];
    if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
      response.candidates[0].groundingMetadata.groundingChunks.forEach((chunk: any) => {
        if (chunk.web) {
          sources.push({
            title: chunk.web.title || 'Source',
            uri: chunk.web.uri
          });
        }
      });
    }

    return { text, sources };

  } catch (error) {
    console.error("AI Service Error:", error);
    return {
      text: "I'm experiencing a temporary connection issue. Please try again later.",
      sources: []
    };
  }
};