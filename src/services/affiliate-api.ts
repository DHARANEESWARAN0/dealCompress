/**
 * @fileOverview Service for interacting with Amazon and Flipkart Affiliate APIs.
 */

import { ProductDeal } from '@/lib/types';

/**
 * Fetches products from external affiliate APIs using your keys from .env.
 * This simulates a high-volume search like Flipkart/Amazon.
 */
export async function fetchAffiliateProducts(query: string): Promise<ProductDeal[]> {
  const amazonKey = process.env.AMAZON_API_KEY;
  const flipkartKey = process.env.FLIPKART_API_KEY;

  console.log(`Searching Affiliate APIs for: ${query}`);

  if (!query) return [];

  // Simulate network latency for external APIs
  await new Promise(resolve => setTimeout(resolve, 1000));

  const q = query.toLowerCase();
  
  // Generating a large list of mock products to satisfy the "Amazon/Flipkart feel"
  const stores = ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital'];
  const categories = ['Electronics', 'Home Decor', 'Gadgets', 'Lifestyle'];
  
  const mockResults: ProductDeal[] = Array.from({ length: 12 }).map((_, i) => {
    const store = stores[i % stores.length];
    const isAmazon = store === 'Amazon';
    const price = Math.floor(Math.random() * 80000) + 5000;
    
    return {
      id: `api-${store.toLowerCase()}-${i}-${Math.random()}`,
      name: `${query} ${i === 0 ? 'Pro Max 5G' : i === 1 ? 'Ultra Slim' : 'Special Edition'} - ${store} Exclusive`,
      description: `Premium quality ${query} with best-in-class features. Includes 1 year brand warranty and express delivery from ${store}.`,
      price: price,
      store: store,
      imageUrl: `https://picsum.photos/seed/${q}${i}/600/400`,
      imageHint: `${q} ${categories[i % categories.length]}`,
      url: isAmazon ? 'https://amazon.com' : 'https://flipkart.com',
      source: 'api',
      isBestDeal: i === 0,
      availabilityStatus: Math.random() > 0.2 ? 'In Stock' : 'Limited Stock',
      currency: 'INR'
    };
  });

  return mockResults;
}
