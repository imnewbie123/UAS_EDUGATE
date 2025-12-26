'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  askCourseAdvisor
} from '@/ai/flows/ai-course-advisor-support';
import {
  getAICourseAdvisorRecommendations,
} from '@/ai/flows/ai-course-advisor-recommendations';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";


const recommendationsSchema = z.object({
  academicHistory: z.string().min(10, { message: 'Please provide some details about your academic history.' }),
  interests: z.string().min(10, { message: 'Please tell us about your interests.' }),
  careerGoals: z.string().min(10, { message: 'Please describe your career goals.' }),
});

const supportSchema = z.object({
  question: z.string().min(10, { message: 'Please ask a specific question.' }),
});

type AdvisorClientProps = {
  mode: 'recommendations' | 'support';
};

export function AdvisorClient({ mode }: AdvisorClientProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { toast } = useToast();

  const formSchema = mode === 'recommendations' ? recommendationsSchema : supportSchema;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: mode === 'recommendations'
      ? { academicHistory: '', interests: '', careerGoals: '' }
      : { question: '' },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setResult(null);

    try {
      if (mode === 'recommendations') {
        const res = await getAICourseAdvisorRecommendations(values as z.infer<typeof recommendationsSchema>);
        setResult(res.courseRecommendations);
      } else {
        const res = await askCourseAdvisor(values as z.infer<typeof supportSchema>);
        setResult(res.answer);
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: "Failed to get a response from the AI advisor. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>
          {mode === 'recommendations' ? 'Find Your Next Course' : 'Ask a Question'}
        </CardTitle>
        <CardDescription>
          {mode === 'recommendations'
            ? 'Fill in your details below to get personalized course suggestions from our AI.'
            : 'Have a question about courses, prerequisites, or academic policies? Ask away!'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            {mode === 'recommendations' ? (
              <>
                <FormField
                  control={form.control}
                  name="academicHistory"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Academic History</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Completed CS101 with an A, interested in web development..." {...field} />
                      </FormControl>
                      <FormDescription>
                        List relevant courses you've taken and your grades.
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="interests"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Interests</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., AI, machine learning, data visualization, mobile app development..." {...field} />
                      </FormControl>
                      <FormDescription>
                        What topics are you passionate about?
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="careerGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Career Goals</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Become a full-stack developer, work in data science..." {...field} />
                      </FormControl>
                      <FormDescription>
                        What do you want to achieve professionally?
                      </FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </>
            ) : (
              <FormField
                control={form.control}
                name="question"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Question</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., What are the prerequisites for Advanced Quantum Computing?" {...field} rows={5} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Thinking...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get {mode === 'recommendations' ? 'Recommendations' : 'Answer'}
                </>
              )}
            </Button>
          </form>
        </Form>
        
        {isLoading && !result && (
            <div className="mt-8 flex flex-col items-center justify-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p>Our AI advisor is thinking...</p>
            </div>
        )}

        {result && (
          <Card className="mt-8 bg-muted/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Response
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-sm text-foreground">{result}</p>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}
