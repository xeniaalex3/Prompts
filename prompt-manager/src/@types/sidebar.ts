export interface Prompt {
  id: string,
  name: string,
  content: string
}

export interface SidebarContentProps {
  prompts: Prompt[];
}