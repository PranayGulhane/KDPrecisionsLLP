import OpenAI from "openai";

// Use Groq via OpenRouter through Replit's AI Integrations
const openrouter = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENROUTER_BASE_URL || "https://openrouter.ai/api/v1",
  apiKey: process.env.AI_INTEGRATIONS_OPENROUTER_API_KEY || "",
  dangerouslyAllowBrowser: true, // Safe because using Replit's managed API key
  defaultHeaders: {
    "HTTP-Referer": "https://kd-precision.replit.dev",
    "X-Title": "KD Precision Chatbot",
  },
});

interface AIResponse {
  text: string;
  sources: { title: string; uri: string }[];
}

export const generateTechnicalResponse = async (userQuery: string): Promise<AIResponse> => {
  if (!process.env.AI_INTEGRATIONS_OPENROUTER_API_KEY) {
    return {
      text: "I'm sorry, I cannot connect to the AI service at the moment. Please contact us directly at kd.enterprisespune@gmail.com.",
      sources: []
    };
  }

  try {
    const systemPrompt = `You are a helpful assistant for "K D Precision LLP", a precision manufacturing company.
        
Company Profile:
- Name: K D Precision LLP
- Location: Kharadi, Pune, Maharashtra, India
- Incorporated: 19 February 2018
- Classification: Small enterprise under MSME
- GSTIN: 27AATFK1697E1ZU

Products & Services:
- CNC Turned Components
- CNC Precision Components Job Work
- Industrial Bolts and Fasteners
- Shear Bolts
- Blind Flanges

Contact Information:
- Email: kd.enterprisespune@gmail.com
- Address: Damodar Nagar, S. No. 28/2, Old Mundhwa–Kharadi Road, Kharadi, Pune – 411014

GUIDELINES:
- Be professional and concise
- Provide information about our manufacturing capabilities
- If asked about quotes, direct them to use the contact form
- You can provide general manufacturing information but don't invent specific product specs`;

    const response = await openrouter.chat.completions.create({
      model: "groq/mixtral-8x7b-32768", // Groq's Mixtral model via OpenRouter
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userQuery,
        },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const text =
      response.choices[0]?.message?.content ||
      "I apologize, I couldn't generate a response. Please try rephrasing.";

    return { text, sources: [] };
  } catch (error) {
    console.error("AI Service Error:", error);
    return {
      text: "I'm experiencing a temporary connection issue. Please try again later.",
      sources: [],
    };
  }
};