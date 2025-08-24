'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MessageSquareQuote } from 'lucide-react';
import React from 'react';

export interface Devotional {
  quote: string;
  citation: string;
  topic: string;
}

interface DailyDevotionalProps {
  devotional: Devotional;
  onAsk?: () => void;
}

export function DailyDevotional({ devotional, onAsk }: DailyDevotionalProps) {
  return (
    <Card className="animate-in fade-in">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2 text-lg">
          <MessageSquareQuote className="h-5 w-5 text-primary" />
          Today's Devotional Thought
        </CardTitle>
      </CardHeader>
      <CardContent>
        <blockquote className="border-l-4 border-primary pl-4">
          <p className="font-headline text-lg italic leading-relaxed">
            "{devotional.quote}"
          </p>
          <footer className="mt-2 text-sm text-muted-foreground">
            — Ellen G. White, {devotional.citation}
          </footer>
        </blockquote>
      </CardContent>
      {onAsk && (
        <CardFooter>
          <Button onClick={onAsk} variant="default" className="w-full sm:w-auto">
            Ask Ellen White about this
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
