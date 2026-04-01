'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, Lightbulb, Loader2, Search, Wand2, History, AlertTriangle, ArrowRight } from 'lucide-react';

import { getBestTimeToBuyRecommendationAction } from './actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { BestTimeToBuyOutput } from '@/ai/flows/ai-best-time-to-buy-recommendations';
import { Skeleton } from '@/components/ui/skeleton';

const formSchema = z.object({
  productName: z.string().min(2, {
    message: 'Product name must be at least 2 characters.',
  }),
});

export default function BestTimeToBuyPage() {
  const [result, setResult] = useState<BestTimeToBuyOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<'config' | 'api' | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    setIsClient(true);
    const savedHistory = localStorage.getItem('ai_advisor_history');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }
  }, []);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productName: '',
    },
  });

  const addToHistory = (product: string) => {
    const newHistory = [product, ...history.filter(h => h !== product)].slice(0, 5);
    setHistory(newHistory);
    localStorage.setItem('ai_advisor_history', JSON.stringify(newHistory));
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setError(null);
    setErrorType(null);
    setResult(null);
    
    try {
      const response = await getBestTimeToBuyRecommendationAction(values);
      if (response.error) {
        setError(response.error);
        setErrorType(response.errorType || 'api');
      } else if (response.recommendation) {
        setResult(response.recommendation);
        addToHistory(values.productName);
      }
    } catch (e) {
      setError('Failed to communicate with the AI service.');
    } finally {
      setIsLoading(false);
    }
  }

  const renderForm = () => (
     <Card className="shadow-xl border-none bg-card/40 backdrop-blur-md rounded-3xl overflow-hidden ring-1 ring-white/10">
        <CardContent className="p-6 md:p-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start gap-3 flex-col sm:flex-row">
              <FormField
                control={form.control}
                name="productName"
                render={({ field }) => (
                  <FormItem className="flex-1 w-full">
                    <FormControl>
                      <div className="relative">
                         <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                        <Input placeholder="e.g., iPhone 16 Pro, MacBook M3..." className="pl-11 h-14 rounded-2xl border-none bg-background/50 shadow-inner text-lg" {...field} />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} size="lg" className="h-14 px-8 rounded-2xl font-bold shadow-lg w-full sm:w-auto">
                {isLoading ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  'Advise Me'
                )}
              </Button>
            </form>
          </Form>

          {history.length > 0 && (
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-1 mr-2">
                <History className="h-3 w-3" /> Recent:
              </span>
              {history.map((item) => (
                <button
                  key={item}
                  onClick={() => {
                    form.setValue('productName', item);
                    form.handleSubmit(onSubmit)();
                  }}
                  className="text-xs font-bold px-3 py-1.5 rounded-full bg-background/50 border hover:bg-card hover:border-primary transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
  )

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 md:py-20">
      <header className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-xs mb-4 uppercase tracking-wider">
           <Wand2 className="h-3.5 w-3.5" /> Smart Buying Intelligence
        </div>
        <h1 className="text-4xl md:text-6xl font-black tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          AI Shopping Advisor
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground font-medium">
          Not sure if now is the right time to pull the trigger? Let our AI analyze release cycles and seasonal trends for you.
        </p>
      </header>
      
      {!isClient ? <Skeleton className="h-32 w-full rounded-3xl" /> : renderForm()}

      <AnimatePresence mode="wait">
        {(isLoading || error || result) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-12"
          >
            {isLoading && (
              <div className="space-y-6">
                <Skeleton className="h-40 w-full rounded-3xl" />
                <Skeleton className="h-40 w-full rounded-3xl" />
              </div>
            )}

            {error && (
              <Alert variant="destructive" className="rounded-2xl border-2">
                <AlertTriangle className="h-5 w-5" />
                <AlertTitle className="font-bold">Advisor Failure</AlertTitle>
                <AlertDescription className="mt-2 text-base">
                  {error}
                  {errorType === 'config' && (
                    <div className="mt-4 p-4 bg-background/20 rounded-xl text-sm font-mono border border-border">
                      Check your .env file for GEMINI_API_KEY
                    </div>
                  )}
                </AlertDescription>
              </Alert>
            )}

            {result && !isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-primary text-primary-foreground border-none shadow-xl rounded-3xl overflow-hidden">
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <Lightbulb className="h-6 w-6" />
                      <CardTitle className="text-xl font-black uppercase tracking-tight">Recommendation</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-2">
                    <p className="text-xl font-bold leading-tight">{result.recommendation}</p>
                    <div className="mt-8 flex justify-end">
                       <Button variant="secondary" className="rounded-xl font-bold group" asChild>
                          <a href={`/compare?q=${encodeURIComponent(form.getValues('productName'))}`}>
                            Compare Prices <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                          </a>
                       </Button>
                    </div>
                  </CardContent>
                </Card>

                 <Card className="border-none shadow-lg rounded-3xl bg-card/60 backdrop-blur-md">
                  <CardHeader className="pb-2">
                     <div className="flex items-center gap-3">
                      <BrainCircuit className="h-6 w-6 text-primary" />
                      <CardTitle className="text-xl font-bold uppercase tracking-tight">AI Reasoning</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-2">
                    <p className="text-muted-foreground leading-relaxed italic">“{result.reasoning}”</p>
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}