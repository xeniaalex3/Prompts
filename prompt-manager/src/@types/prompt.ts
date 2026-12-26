import { Prompt } from 'next/font/google';

export interface Prompt {
  id: string;
  name: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export type PromptSummary = Pick<Prompt, 'id' | 'name' | 'content'>;

export interface PromptListProps {
  prompts: PromptSummary[];
}

export interface PromptCardProps {
  prompt: PromptSummary;
}
