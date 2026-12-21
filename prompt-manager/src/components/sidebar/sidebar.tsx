import { prisma } from '@/lib/prisma';
import { SidebarContent } from './sidebar_content';

export const Sidebar = async () => {
  const prompts = await prisma.prompt.findMany();
  return <SidebarContent prompts={prompts} />;
};
