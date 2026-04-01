'use server';

import {
  getBestTimeToBuyRecommendation,
  type BestTimeToBuyInput,
  type BestTimeToBuyOutput,
} from '@/ai/flows/ai-best-time-to-buy-recommendations';
import { isAIConfigured } from '@/ai/genkit';

export async function getBestTimeToBuyRecommendationAction(
  input: BestTimeToBuyInput
): Promise<{ recommendation: BestTimeToBuyOutput | null; error: string | null; errorType?: 'config' | 'api' }> {
  try {
    if (!isAIConfigured()) {
      return { 
        recommendation: null, 
        error: 'Gemini API Key is missing or invalid. Please add it to your .env file.',
        errorType: 'config'
      };
    }

    const recommendation = await getBestTimeToBuyRecommendation(input);
    return { recommendation, error: null };
  } catch (e: any) {
    console.error('AI Advisor Action Error:', e);
    const errorMessage = e instanceof Error ? e.message : 'An unknown AI error occurred.';
    return { 
      recommendation: null, 
      error: errorMessage,
      errorType: 'api'
    };
  }
}
