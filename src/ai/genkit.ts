import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/google-genai';

const rawKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY;
const apiKey = rawKey?.trim();

export const googleAIPlugin = googleAI({apiKey});

// Explicit model identifier for standard Gemini 1.5 Flash
export const MODEL_ID = 'googleai/gemini-1.5-flash';

export const ai = genkit({
  plugins: [googleAIPlugin],
  model: MODEL_ID, // Setting global default model to resolve 404 errors
});

export function isAIConfigured() {
  return !!apiKey && apiKey.length > 10;
}