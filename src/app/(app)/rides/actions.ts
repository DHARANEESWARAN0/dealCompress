
'use server';

import { fetchRideEstimates, type RideEstimate } from '@/services/rides-api';

export async function getRideEstimatesAction(pickup: string, dropoff: string): Promise<{ results: RideEstimate[]; error: string | null }> {
  try {
    if (!pickup || !dropoff) throw new Error("Locations are required.");
    const results = await fetchRideEstimates(pickup, dropoff);
    return { results, error: null };
  } catch (e: any) {
    console.error('Ride search error:', e);
    return { results: [], error: 'Failed to fetch live ride estimates.' };
  }
}
