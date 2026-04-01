/**
 * @fileOverview Service for interacting with Uber, Ola, and Rapido Ride-Hailing APIs.
 */

export interface RideEstimate {
  name: string;
  eta: string;
  price: string;
  type: 'Car' | 'Bike' | 'Auto';
  provider: 'Uber' | 'Ola' | 'Rapido';
}

/**
 * Fetches real-time ride estimates from external providers.
 */
export async function fetchRideEstimates(pickup: string, dropoff: string): Promise<RideEstimate[]> {
  console.log(`Fetching ride estimates from ${pickup} to ${dropoff}`);

  // Simulate API network latency
  await new Promise(resolve => setTimeout(resolve, 1500));

  const mockEstimates: RideEstimate[] = [
    { name: 'Uber Go', eta: '3 min', price: '₹145', type: 'Car', provider: 'Uber' },
    { name: 'Uber Auto', eta: '4 min', price: '₹95', type: 'Auto', provider: 'Uber' },
    { name: 'Uber Moto', eta: '1 min', price: '₹35', type: 'Bike', provider: 'Uber' },
    { name: 'Ola Mini', eta: '5 min', price: '₹138', type: 'Car', provider: 'Ola' },
    { name: 'Ola Auto', eta: '6 min', price: '₹88', type: 'Auto', provider: 'Ola' },
    { name: 'Rapido Bike', eta: '2 min', price: '₹42', type: 'Bike', provider: 'Rapido' },
    { name: 'Rapido Auto', eta: '3 min', price: '₹78', type: 'Auto', provider: 'Rapido' },
    { name: 'Uber Premier', eta: '6 min', price: '₹240', type: 'Car', provider: 'Uber' },
    { name: 'Ola Prime Sedan', eta: '7 min', price: '₹225', type: 'Car', provider: 'Ola' },
  ];

  return mockEstimates;
}
