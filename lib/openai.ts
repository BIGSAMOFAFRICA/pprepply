import { z } from 'zod';
import type { ScoreBreakdown } from '@/types';

export interface OpenAIInsightPayload {
  user: {
    login: string;
    name: string | null;
    bio: string | null;
    followers: number;
    public_repos: number;
    company: string | null;
  };
  score: number;
  breakdown: ScoreBreakdown;
  languages: Array<{ name: string; percentage: number }>;
  topRepos: Array<{ name: string; description: string | null; language: string | null; stars: number; forks: number }>;
  companyName?: string;
}

const analysisSchema = z.object({
  summary: z.string().min(1),
  keyStrengths: z.array(z.string()),
  risks: z.array(z.string()),
  actionPlan: z.array(z.object({
    title: z.string(),
    description: z.string(),
    steps: z.array(z.string()),
  })),
  companyMatches: z.array(z.object({
    name: z.string(),
    domain: z.string(),
    fitScore: z.number(),
    reason: z.string(),
  })).optional(),
});

const qualificationSchema = z.object({
  company: z.string(),
  probability: z.number(),
  verdict: z.string(),
  message: z.string(),
});

export type GeminiAnalysis = z.infer<typeof analysisSchema>;
export type GeminiCompanyQualification = z.infer<typeof qualificationSchema>;

function extractJson(content: string) {
  const trimmed = content.trim();
  const fenced = trimmed.match(/```json\s*([\s\S]*?)```/i) || trimmed.match(/```\s*([\s\S]*?)```/i);
  if (fenced) return JSON.parse(fenced[1].trim());
  return JSON.parse(trimmed);
}

function buildGeminiRequestText(schema: Record<string, unknown>, payload: OpenAIInsightPayload | (OpenAIInsightPayload & { companyName: string })) {
  return JSON.stringify({
    task: 'Analyze this developer profile and return valid JSON only.',
    schema,
    payload,
  });
}

async function callGemini(text: string, temperature = 0.4): Promise<unknown | null> {
  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  const model = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
  const body = JSON.stringify({
    contents: [{
      parts: [{ text }],
    }],
    generationConfig: {
      temperature,
      responseMimeType: 'application/json',
    },
  });
  let res: Response | undefined;

  for (let attempt = 0; attempt < 2; attempt++) {
    res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body,
    });

    if (res.status !== 503 || attempt === 1) break;
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }

  if (!res) {
    throw new Error('Gemini API request did not return a response.');
  }

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`Gemini API failed: ${error}`);
  }

  const data = await res.json() as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const candidateText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!candidateText) {
    throw new Error('Gemini returned no analysis content.');
  }
  return extractJson(candidateText);
}

export async function getOpenAIAnalysis(payload: OpenAIInsightPayload): Promise<GeminiAnalysis | null> {
  const prompt = buildGeminiRequestText({
    summary: 'string',
    keyStrengths: ['string'],
    risks: ['string'],
    actionPlan: [{ title: 'string', description: 'string', steps: ['string'] }],
    companyMatches: [{ name: 'string', domain: 'string', fitScore: 0, reason: 'string' }],
  }, payload);

  const result = await callGemini(prompt, 0.4);
  return result === null ? null : analysisSchema.parse(result);
}

export async function getOpenAICompanyQualification(payload: OpenAIInsightPayload & { companyName: string }): Promise<GeminiCompanyQualification | null> {
  const prompt = buildGeminiRequestText({
    company: 'string',
    probability: 0,
    verdict: 'string',
    message: 'string',
  }, payload);

  const result = await callGemini(prompt, 0.3);
  return result === null ? null : qualificationSchema.parse(result);
}
