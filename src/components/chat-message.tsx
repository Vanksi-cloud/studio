'use client';

import type { Message } from './chat-interface';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Bot, User } from 'lucide-react';
import React from 'react';

interface ChatMessageProps {
  message: Message;
  isLoading?: boolean;
}

const parseContent = (content: string) => {
    const citationRegex = /\(([^)]+,\s*p\.\s*\d+)\)$/m;
    const match = content.match(citationRegex);
    
    if (match) {
        const mainText = content.substring(0, match.index).trim();
        const citation = match[0];
        return { mainText, citation };
    }
    
    return { mainText: content, citation: null };
};


export function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const isAssistant = message.role === 'assistant';
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';
  
  if (isSystem) {
      return (
          <div className="flex items-center justify-center text-sm text-muted-foreground italic">
              {message.content}
          </div>
      )
  }

  const { mainText, citation } = typeof message.content === 'string' ? parseContent(message.content) : { mainText: message.content, citation: null };

  return (
    <div
      className={cn('flex items-start gap-4 animate-in fade-in', isUser && 'justify-end')}
    >
      {isAssistant && (
        <Avatar className="h-10 w-10 border-2 border-primary/20">
          <AvatarImage src="https://placehold.co/40x40.png" alt="Ellen G. White" data-ai-hint="Ellen White portrait" />
          <AvatarFallback>
            <Bot />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          'max-w-xl rounded-lg p-4 shadow-sm',
          isAssistant && 'bg-card font-headline',
          isUser && 'bg-primary/20 font-body'
        )}
      >
        <div className={cn('whitespace-pre-wrap', isLoading && 'animate-pulse')}>
            {mainText}
        </div>
        {citation && (
            <p className="mt-2 text-xs text-muted-foreground italic">{citation}</p>
        )}
      </div>

      {isUser && (
        <Avatar className="h-10 w-10 border-2 border-primary/20">
            <AvatarFallback className="bg-primary/20 text-primary">
                <User />
            </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}
