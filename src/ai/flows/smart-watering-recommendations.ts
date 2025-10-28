'use server';

/**
 * @fileOverview Provides AI-powered watering recommendations based on plant type, soil conditions, historical data, and weather forecasts.
 *
 * - getSmartWateringRecommendation - A function that generates watering recommendations.
 * - SmartWateringInput - The input type for the getSmartWateringRecommendation function.
 * - SmartWateringOutput - The return type for the getSmartWateringRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PlantTypeSchema = z.enum(['Rose', 'Tomato', 'Lavender', 'Succulent', 'Other']);

const SoilTypeSchema = z.enum(['Sandy', 'Clay', 'Loamy', 'Silty', 'Peaty']);

const WeatherForecastSchema = z.object({
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity percentage.'),
  precipitation: z.number().describe('The amount of precipitation expected in mm.'),
});

const HistoricalDataSchema = z.object({
  averageSoilMoisture: z
    .number()
    .describe('The average soil moisture level over the past week (percentage).'),
  wateringFrequency: z.number().describe('The number of times the plant was watered in the past week.'),
});

const SmartWateringInputSchema = z.object({
  plantType: PlantTypeSchema.describe('The type of plant.'),
  soilType: SoilTypeSchema.describe('The type of soil.'),
  weatherForecast: WeatherForecastSchema.describe('The weather forecast for the next 24 hours.'),
  historicalData: HistoricalDataSchema.describe('Historical watering and soil moisture data.'),
  currentSoilMoisture: z
    .number()
    .describe('The current soil moisture level (percentage).'),
});
export type SmartWateringInput = z.infer<typeof SmartWateringInputSchema>;

const SmartWateringOutputSchema = z.object({
  recommendation: z.string().describe('The AI-powered watering recommendation.'),
  reasoning: z.string().describe('The reasoning behind the recommendation.'),
});
export type SmartWateringOutput = z.infer<typeof SmartWateringOutputSchema>;

export async function getSmartWateringRecommendation(
  input: SmartWateringInput
): Promise<SmartWateringOutput> {
  return smartWateringRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartWateringPrompt',
  input: {schema: SmartWateringInputSchema},
  output: {schema: SmartWateringOutputSchema},
  prompt: `You are an expert gardening assistant. Provide watering recommendations based on the following information:

Plant Type: {{{plantType}}}
Soil Type: {{{soilType}}}
Weather Forecast: Temperature: {{{weatherForecast.temperature}}}°C, Humidity: {{{weatherForecast.humidity}}}%, Precipitation: {{{weatherForecast.precipitation}}}mm
Historical Data: Average Soil Moisture: {{{historicalData.averageSoilMoisture}}}%, Watering Frequency: {{{historicalData.wateringFrequency}}} times/week
Current Soil Moisture: {{{currentSoilMoisture}}}%

Consider all these factors to provide a concise watering recommendation and explain your reasoning. Suggest the time of the day to water the plant and any special instructions for the specific plant type.
`,
});

const smartWateringRecommendationFlow = ai.defineFlow(
  {
    name: 'smartWateringRecommendationFlow',
    inputSchema: SmartWateringInputSchema,
    outputSchema: SmartWateringOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
