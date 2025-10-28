'use server';

import { getSmartWateringRecommendation } from '@/ai/flows/smart-watering-recommendations';
import type { SmartWateringInput, SmartWateringOutput } from '@/lib/types';

type FormState = {
  status: 'idle' | 'loading' | 'success' | 'error';
  recommendation: SmartWateringOutput | null;
  error: string | null;
};

export async function getRecommendationAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const input: SmartWateringInput = {
      plantType: formData.get('plantType') as SmartWateringInput['plantType'],
      soilType: formData.get('soilType') as SmartWateringInput['soilType'],
      currentSoilMoisture: Number(formData.get('currentSoilMoisture')),
      // Using mock data for weather and historical as per the plan
      weatherForecast: {
        temperature: 24,
        humidity: 65,
        precipitation: 0,
      },
      historicalData: {
        averageSoilMoisture: 55,
        wateringFrequency: 3,
      },
    };

    const recommendation = await getSmartWateringRecommendation(input);

    return {
      status: 'success',
      recommendation,
      error: null,
    };
  } catch (error) {
    return {
      status: 'error',
      recommendation: null,
      error: error instanceof Error ? error.message : 'An unknown error occurred.',
    };
  }
}
