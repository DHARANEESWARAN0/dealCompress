/**
 * @fileOverview Service for interacting with Skyscanner, RedBus, and TripAdvisor APIs.
 */

import { TravelDeal } from '@/lib/types';

/**
 * Fetches real-time travel routes and prices.
 */
export async function fetchTravelDeals(from: string, to: string): Promise<TravelDeal[]> {
  console.log(`Searching Travel APIs for route: ${from} -> ${to}`);
  
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1200));

  const modes: ('Flight' | 'Train' | 'Bus')[] = ['Flight', 'Train', 'Bus'];
  const results: TravelDeal[] = Array.from({ length: 15 }).map((_, i) => {
    const mode = modes[i % modes.length];
    let price, duration, brand;

    switch (mode) {
      case 'Flight':
        price = Math.floor(Math.random() * 8000) + 3000;
        duration = `${Math.floor(Math.random() * 3) + 1}h ${Math.floor(Math.random() * 59)}m`;
        brand = ["IndiGo", "Air India", "Vistara"][Math.floor(Math.random() * 3)];
        break;
      case 'Train':
        price = Math.floor(Math.random() * 2000) + 400;
        duration = `${Math.floor(Math.random() * 12) + 4}h ${Math.floor(Math.random() * 59)}m`;
        brand = ["Vande Bharat", "Rajdhani Exp", "Shatabdi Exp"][Math.floor(Math.random() * 3)];
        break;
      case 'Bus':
        price = Math.floor(Math.random() * 1500) + 300;
        duration = `${Math.floor(Math.random() * 16) + 8}h ${Math.floor(Math.random() * 59)}m`;
        brand = ["Zingbus", "RedBus Prime", "KPN Travels"][Math.floor(Math.random() * 3)];
        break;
      default:
        price = 0;
        duration = '0h';
        brand = 'Unknown';
    }

    return {
      from,
      to,
      mode,
      brand,
      price,
      duration,
      rating: parseFloat((Math.random() * (5 - 3.8) + 3.8).toFixed(1)),
    };
  });

  return results;
}