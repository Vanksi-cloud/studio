"use client";

import { handleAskQuestion, handleSummarizeTopic } from '@/app/actions';
import { ChatInterface, type Message } from '@/components/chat-interface';
import { DailyDevotional } from '@/components/daily-devotional';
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
import { useToast } from '@/hooks/use-toast';
import { Book, Menu, MessageSquare } from 'lucide-react';
import React, { useCallback, useState } from 'react';

const initialDevotional = {
  quote: "Prayer is the opening of the heart to God as to a friend. Not that it is necessary in order to make known to God what we are, but in order to enable us to receive Him. Prayer does not bring God down to us, but brings us up to Him.",
  citation: "Steps to Christ, p. 93",
  topic: "Prayer"
};

const initialMessage: Message = {
  id: 'initial-devotional',
  role: 'system',
  content: <DailyDevotional devotional={initialDevotional} />,
};

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([initialMessage]);
  const [isLoading, setIsLoading] = useState(false);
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
  
  const handleAskAboutDevotional = useCallback(() => {
    sendMessage(`What more can you tell me about ${initialDevotional.topic}?`);
  }, [sendMessage]);

  // Update the initial message to pass the handler
  initialMessage.content = <DailyDevotional devotional={initialDevotional} onAsk={handleAskAboutDevotional} />;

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
            <ChatInterface
              messages={messages}
              isLoading={isLoading}
              onSendMessage={sendMessage}
            />
          </SidebarInset>
        </div>
      </div>
    </SidebarProvider>
  );
}
