'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing 'best time to buy' recommendations using AI.
 * 
 * - getBestTimeToBuyRecommendation - A function that handles the AI advisory process.
 * - BestTimeToBuyInput - The input type for the recommendation.
 * - BestTimeToBuyOutput - The return type for the recommendation.
 */

import {ai, MODEL_ID} from '@/ai/genkit';
import {z} from 'genkit';

const BestTimeToBuyInputSchema = z.object({
  productName: z.string().min(1).describe('The name of the product to get a recommendation for.'),
});
export type BestTimeToBuyInput = z.infer<typeof BestTimeToBuyInputSchema>;

const BestTimeToBuyOutputSchema = z.object({
  recommendation: z.string().describe('The recommendation for the best time to buy the product.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
});
export type BestTimeToBuyOutput = z.infer<typeof BestTimeToBuyOutputSchema>;

const bestTimeToBuyPrompt = ai.definePrompt({
  name: 'bestTimeToBuyPrompt',
  input: {schema: BestTimeToBuyInputSchema},
  output: {schema: BestTimeToBuyOutputSchema},
  model: MODEL_ID,
  system: `You are an expert shopping analyst. Your goal is to provide insightful recommendations on the best time to buy a given product. 
  
  Your analysis should be based on general knowledge of:
  - Typical product release cycles.
  - Seasonal demand.
  - Major annual sales events.

  Provide a clear recommendation and a detailed reasoning to back it up.
  `,
  prompt: `What is the best time to buy a "{{productName}}"?`,
});

const bestTimeToBuyFlow = ai.defineFlow({
    name: 'bestTimeToBuyFlow',
    inputSchema: BestTimeToBuyInputSchema,
    outputSchema: BestTimeToBuyOutputSchema,
  },
  async input => {
    const {output} = await bestTimeToBuyPrompt(input);
    if (!output) {
      throw new Error('The AI Advisor was unable to generate a recommendation. Please try a different product.');
    }
    return output;
  }
);

export async function getBestTimeToBuyRecommendation(input: BestTimeToBuyInput): Promise<BestTimeToBuyOutput> {
  return bestTimeToBuyFlow(input);
}