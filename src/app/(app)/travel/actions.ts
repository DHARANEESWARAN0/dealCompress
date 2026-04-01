
'use server';

import { fetchTravelDeals } from '@/services/travel-api';
import { TravelDeal } from '@/lib/types';

export async function searchTravelAction(from: string, to: string): Promise<{ results: TravelDeal[]; error: string | null }> {
  try {
    if (!from || !to) throw new Error("Source and destination are required.");
    const results = await fetchTravelDeals(from, to);
    return { results, error: null };
  } catch (e: any) {
    console.error('Travel search error:', e);
    return { results: [], error: 'Failed to find travel routes. Please check your API configuration.' };
  }
}
