'use client';
import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Sparkles, LoaderCircle } from 'lucide-react';
import { PlantTypes, SoilTypes } from '@/lib/types';

export function RecommendationForm() {
  const { pending } = useFormStatus();

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="plantType">Plant Type</Label>
          <Select name="plantType" defaultValue="Tomato" required>
            <SelectTrigger id="plantType">
              <SelectValue placeholder="Select a plant" />
            </SelectTrigger>
            <SelectContent>
              {PlantTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="soilType">Soil Type</Label>
          <Select name="soilType" defaultValue="Loamy" required>
            <SelectTrigger id="soilType">
              <SelectValue placeholder="Select soil" />
            </SelectTrigger>
            <SelectContent>
              {SoilTypes.map((type) => (
                <SelectItem key={type} value={type}>
                  {type}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label htmlFor="currentSoilMoisture">Current Soil Moisture (%)</Label>
        <Input 
          id="currentSoilMoisture"
          name="currentSoilMoisture"
          type="number"
          defaultValue="40"
          min="0"
          max="100"
          required
        />
      </div>
      <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
        {pending ? (
          <LoaderCircle className="animate-spin mr-2" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        Get Recommendation
      </Button>
    </div>
  );
}
