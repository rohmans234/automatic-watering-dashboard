'use client';
import { useFormState } from 'react-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import { getRecommendationAction } from '@/app/actions';
import { RecommendationForm } from './recommendation-form';

const initialState = {
  status: 'idle' as const,
  recommendation: null,
  error: null,
};

export function RecommendationCard() {
  const [state, formAction] = useFormState(getRecommendationAction, initialState);

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <CardTitle>Smart Watering Recommendation</CardTitle>
        <CardDescription>Let AI help you decide when and how much to water.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <RecommendationForm />
        </form>

        {state.status === 'success' && state.recommendation && (
          <Alert className="mt-4 border-primary/50 text-primary">
            <CheckCircle className="h-4 w-4 !text-primary" />
            <AlertTitle className="font-semibold">AI Recommendation</AlertTitle>
            <AlertDescription className="text-foreground">
              <p className="font-medium mb-1">{state.recommendation.recommendation}</p>
              <p className="text-sm text-muted-foreground">{state.recommendation.reasoning}</p>
            </AlertDescription>
          </Alert>
        )}
        
        {state.status === 'error' && (
           <Alert variant="destructive" className="mt-4">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              {state.error || 'Could not fetch recommendation.'}
            </AlertDescription>
          </Alert>
        )}

        {state.status === 'idle' && (
          <Alert className="mt-4">
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Get Started</AlertTitle>
            <AlertDescription>
              Fill out the form above to get a personalized watering recommendation from our AI assistant.
            </AlertDescription>
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}
