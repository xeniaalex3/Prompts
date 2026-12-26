import { PromptListProps } from '@/@types/prompt';
import { PromptCard } from '../prompt-card/prompt-card';

export const PromptList = ({ prompts }: PromptListProps) => {
  return (
    <ul className="space-y-3">
      {prompts.map((prompt) => (
        <PromptCard key={prompt.id} prompt={prompt} />
      ))}
    </ul>
  );
};
