
'use server';

import { affiliateSearch } from '@/ai/flows/affiliate-search-flow';
import { ProductDeal } from '@/lib/types';

export async function searchAffiliateProductsAction(query: string): Promise<{ results: ProductDeal[]; summary: string; error: string | null }> {
  try {
    const { results, summary } = await affiliateSearch({ query });
    return { results, summary, error: null };
  } catch (e: any) {
    console.error('Affiliate search error:', e);
    return { results: [], summary: '', error: 'Failed to fetch external deals.' };
  }
}
