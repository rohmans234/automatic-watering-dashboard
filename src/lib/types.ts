import type { z } from 'zod';
import type { smartWateringRecommendationFlow } from '@/ai/flows/smart-watering-recommendations';

export const PlantTypes = ['Rose', 'Tomato', 'Lavender', 'Succulent', 'Other'] as const;
export const SoilTypes = ['Sandy', 'Clay', 'Loamy', 'Silty', 'Peaty'] as const;

export type PlantType = (typeof PlantTypes)[number];
export type SoilType = (typeof SoilTypes)[number];

export type SmartWateringInput = z.infer<typeof smartWateringRecommendationFlow.inputSchema>;
export type SmartWateringOutput = z.infer<typeof smartWateringRecommendationFlow.outputSchema>;
