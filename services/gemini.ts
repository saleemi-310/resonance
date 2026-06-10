// services/gemini.ts

import { GoogleGenerativeAI } from "@google/generative-ai";

export interface AIInsights {
  archetype: string;
  roast: string;
  careerAudit: string;
}

interface GenerateInsightsParams {
  provider: "github" | "spotify";
  metrics: {
    discipline: number;
    chaos: number;
    energy: number;
    creativity: number;
    mainstream: number;
  };
  topItems: string[];
  traits: string[];
}

const FALLBACK_INSIGHTS: AIInsights = {
  archetype: "The Digital Enigma",
  roast:
    "Your behavioral data looks statistically confusing. Either you're multidimensional or your habits were assembled during a caffeine emergency.",
  careerAudit:
    "Behavioral signal extraction completed successfully, but deeper interpretation requires stronger platform context.",
};

// Initialize once
const apiKey = process.env.GEMINI_API_KEY || "";

const genAI = apiKey
  ? new GoogleGenerativeAI(apiKey)
  : null;

const model = genAI
  ? genAI.getGenerativeModel({
      model: "gemini-3.1-flash-lite",
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.8,
      },
    })
  : null;

function normalizeText(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export async function generateInsights({
  provider,
  metrics,
  topItems,
  traits,
}: GenerateInsightsParams): Promise<AIInsights> {
  try {
    if (!model) {
      console.error("Missing GEMINI_API_KEY");
      return FALLBACK_INSIGHTS;
    }

    const itemSummary =
      topItems.length > 0
        ? topItems.join(", ")
        : "No dominant patterns detected";

    const traitSummary =
      traits.length > 0
        ? traits.join(" | ")
        : "Enigmatic Neutrality";

    const context =
      provider === "github"
        ? `Top programming languages: ${itemSummary}`
        : `Top music artists: ${itemSummary}`;

    const prompt = `
You are an analytical, witty, slightly cynical behavioral profiler.

Analyze this user's ${provider} behavioral patterns.

Behavioral Metrics:
- Discipline: ${metrics.discipline}
- Chaos: ${metrics.chaos}
- Energy: ${metrics.energy}
- Creativity: ${metrics.creativity}
- Mainstream: ${metrics.mainstream}

Derived Psychological Traits:
[ ${traitSummary} ]

Additional Context:
${context}

Rules:
- Focus heavily on contradictions and internal tension.
- Keep the profile psychologically observant and believable.
- Avoid generic motivational language.
- Avoid sounding like astrology.
- Avoid corporate HR language.
- Do not invent behaviors unsupported by the metrics.
- Keep responses concise and sharp.
- Each JSON string value must stay under 220 characters.

Return ONLY valid JSON matching this schema:

{
  "archetype": "A catchy 3-to-4 word archetype title",
  "roast": "A funny, highly specific, slightly cynical 2-sentence roast.",
  "careerAudit": "A concise 2-sentence behavioral work-style analysis."
}
`;

    const result = await model.generateContent(prompt);

    const responseText = result.response.text().trim();

    let parsed: unknown;

    try {
      parsed = JSON.parse(responseText);
    } catch {
      console.error("Invalid Gemini JSON:", responseText);
      return FALLBACK_INSIGHTS;
    }

    if (!parsed || typeof parsed !== "object") {
      return FALLBACK_INSIGHTS;
    }

    const aiData: AIInsights = {
      archetype: normalizeText(
        String((parsed as AIInsights).archetype || "")
      ),
      roast: normalizeText(
        String((parsed as AIInsights).roast || "")
      ),
      careerAudit: normalizeText(
        String((parsed as AIInsights).careerAudit || "")
      ),
    };

    // THE FIX: Relaxed the length limits so Gemini has room to breathe, 
    // but still protects against massive hallucinations.
    const isValid =
      aiData.archetype.trim().length > 0 &&
      aiData.archetype.length < 100 &&
      aiData.roast.trim().length > 0 &&
      aiData.roast.length < 400 &&
      aiData.careerAudit.trim().length > 0 &&
      aiData.careerAudit.length < 400;

    if (!isValid) {
      // THE FIX: Explicitly log the responseText so we can debug future issues
      console.error("Gemini JSON failed strict validation. Raw output was:", responseText);
      return FALLBACK_INSIGHTS;
    }

    return aiData;
  } catch (error) {
    console.error("Gemini generation failed:", error);
    return FALLBACK_INSIGHTS;
  }
}