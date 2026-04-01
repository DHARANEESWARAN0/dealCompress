'use server';

/**
 * @fileOverview AI Search Agent for finding products across multiple affiliate platforms.
 */

import { ai, MODEL_ID } from '@/ai/genkit';
import { z } from 'genkit';
import { fetchAffiliateProducts } from '@/services/affiliate-api';
import { ProductDeal } from '@/lib/types';

const AffiliateSearchInputSchema = z.object({
  query: z.string().describe('The search query for products.'),
});

const AffiliateSearchOutputSchema = z.object({
  results: z.array(z.any()).describe('A list of products found across platforms.'),
  summary: z.string().describe('A brief AI summary of the best deals found.'),
});

export async function affiliateSearch(input: { query: string }): Promise<{ results: ProductDeal[], summary: string }> {
  return affiliateSearchFlow(input);
}

const affiliateSearchFlow = ai.defineFlow(
  {
    name: 'affiliateSearchFlow',
    inputSchema: AffiliateSearchInputSchema,
    outputSchema: AffiliateSearchOutputSchema,
  },
  async (input) => {
    const apiResults = await fetchAffiliateProducts(input.query);

    const { text } = await ai.generate({
      model: MODEL_ID,
      prompt: `You are a shopping expert. I found these products for "${input.query}":
      ${JSON.stringify(apiResults)}
      
      Give me a 1-sentence summary of which store has the best value for this specific search.`,
    });

    return {
      results: apiResults,
      summary: text,
    };
  }
);