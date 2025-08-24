"use client";

import { handleAskQuestion, handleSummarizeTopic, handleGenerateDevotional } from '@/app/actions';
import { ChatInterface, type Message } from '@/components/chat-interface';
import { DailyDevotional, Devotional } from '@/components/daily-devotional';
import { LoginButton } from '@/components/login-button';
import { TopicExplorer } from '@/components/topic-explorer';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Book, Menu, MessageSquare } from 'lucide-react';
import React, { useCallback, useState, useEffect } from 'react';

const createInitialMessage = (devotional: Devotional, onAsk: () => void): Message => ({
    id: 'initial-devotional',
    role: 'system',
    content: <DailyDevotional devotional={devotional} onAsk={onAsk} />,
});

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [devotional, setDevotional] = useState<Devotional | null>(null);
  const { toast } = useToast();

  const addMessage = (message: Message) => {
    setMessages((prev) => [...prev, message]);
  };

  const sendMessage = useCallback(
    async (text: string) => {
      if (isLoading) return;

      const userMessage: Message = {
        id: crypto.randomUUID(),
        role: 'user',
        content: text,
      };
      addMessage(userMessage);
      setIsLoading(true);

      const response = await handleAskQuestion({ question: text });

      if (response.success && response.data) {
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response.data.answer,
        };
        addMessage(assistantMessage);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: response.error || 'Failed to get a response.',
        });
        const errorMessage: Message = {
            id: crypto.randomUUID(),
            role: 'system',
            content: <p className="text-destructive text-center">{response.error}</p>,
        };
        addMessage(errorMessage);
      }
      setIsLoading(false);
    },
    [isLoading, toast]
  );
  
  const handleAskAboutDevotional = useCallback(() => {
    if (devotional) {
      sendMessage(`What more can you tell me about ${devotional.topic}?`);
    }
  }, [devotional, sendMessage]);

  useEffect(() => {
    const fetchDevotional = async () => {
        const response = await handleGenerateDevotional();
        if(response.success && response.data) {
            setDevotional(response.data);
        } else {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: response.error || 'Failed to load devotional.',
            });
        }
    }
    fetchDevotional();
  }, [toast]);

  useEffect(() => {
    if (devotional) {
        setMessages([createInitialMessage(devotional, handleAskAboutDevotional)])
    }
  }, [devotional, handleAskAboutDevotional]);

  const selectTopic = useCallback(
    async (topic: string) => {
      if (isLoading) return;

      const systemMessage: Message = {
        id: crypto.randomUUID(),
        role: 'system',
        content: `Exploring the topic: ${topic}`,
      };
      addMessage(systemMessage);
      setIsLoading(true);

      const response = await handleSummarizeTopic({ topic });

      if (response.success && response.data) {
        const assistantMessage: Message = {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: response.data.summary,
        };
        addMessage(assistantMessage);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: response.error || 'Failed to summarize the topic.',
        });
      }
      setIsLoading(false);
    },
    [isLoading, toast]
  );

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full flex-col bg-background">
        <header className="flex h-16 shrink-0 items-center justify-between border-b px-4 md:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden">
              <Menu className="h-6 w-6" />
            </SidebarTrigger>
            <MessageSquare className="h-6 w-6" />
            <h1 className="font-headline text-xl font-bold">Ellen's Insights</h1>
          </div>
          <LoginButton />
        </header>

        <div className="flex flex-1 overflow-hidden">
          <Sidebar
            collapsible="icon"
            className="flex-col data-[collapsible=icon]:w-14"
          >
            <SidebarHeader className="p-2 pb-0">
                <div className="flex h-12 items-center gap-2 rounded-md px-2 text-sidebar-foreground">
                    <Book className="h-5 w-5 shrink-0" />
                    <span className="text-base font-semibold group-data-[collapsible=icon]:hidden">
                    Topics
                    </span>
                </div>
            </SidebarHeader>
            <SidebarContent className="p-2 pt-0">
              <TopicExplorer onSelectTopic={selectTopic} />
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            {messages.length === 0 && (
                 <div className="flex h-full flex-1 flex-col">
                     <div className="flex-1">
                        <div className="container mx-auto max-w-4xl space-y-8 p-4 md:p-6">
                            <Card>
                                <CardHeader>
                                    <Skeleton className="h-6 w-1/2" />
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        <Skeleton className="h-4 w-full" />
                                        <Skeleton className="h-4 w-full" />
                                        <Skeleton className="h-4 w-3/4" />
                                        <Skeleton className="h-4 w-1/2 mt-2" />
                                    </div>
                                </CardContent>
                                <CardFooter>
                                    <Skeleton className="h-10 w-48" />
                                </CardFooter>
                            </Card>
                        </div>
                     </div>
                      <div className="border-t bg-card/50">
                        <div className="container mx-auto max-w-4xl p-4 md:p-6">
                            <Skeleton className="h-20 w-full" />
                        </div>
                    </div>
                </div>
            )}
            {messages.length > 0 && (
                <ChatInterface
                    messages={messages}
                    isLoading={isLoading}
                    onSendMessage={sendMessage}
                />
            )}
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
