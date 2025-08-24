'use client';

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Flame, Heart, Home, Leaf, Users } from 'lucide-react';
import React from 'react';

interface TopicExplorerProps {
  onSelectTopic: (topic: string) => void;
}

const topics = [
  { name: 'Faith', icon: Flame },
  { name: 'Prophecy', icon: Leaf },
  { name: 'Family', icon: Users },
  { name: 'Health', icon: Heart },
  { name: 'Daily Living', icon: Home },
];

export function TopicExplorer({ onSelectTopic }: TopicExplorerProps) {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          {topics.map((topic) => (
            <SidebarMenuItem key={topic.name}>
              <SidebarMenuButton
                onClick={() => onSelectTopic(topic.name)}
                className="w-full justify-start"
                tooltip={topic.name}
              >
                <topic.icon className="h-4 w-4" />
                <span>{topic.name}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}
