'use client';

import { startTransition, useState } from 'react';
import { Button } from '../ui/button';
import {
  ArrowLeftToLine,
  X as CloseButton,
  Plus as AddIcon,
  ArrowRightToLine,
} from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Logo } from '../logo/logo';
import { SidebarContentProps } from '@/@types/sidebar';
import { Input } from '../ui/input';

export const SidebarContent = ({ prompts }: SidebarContentProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const collapsedSideBar = () => setIsCollapsed(true);
  const expandSideBar = () => setIsCollapsed(false);

  const handleNewPrompt = () => router.push('/new');

  const handleQueryChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newQuery = event.target.value;
    setQuery(newQuery);

    startTransition(() => {
      const url = newQuery ? `/?q=${encodeURIComponent(newQuery)}` : '/';
      router.push(url, { scroll: false });
    });
  };

  return (
    <aside
      className={`border-r border-gray-700 flex flex-col h-full bg-gray-800 transition-[transform,width] duration-300 ease-in-out fixed md:relative left-0 top-0 z-50 md:z-auto w-[80w] sm:w-[320px] ${isCollapsed ? 'md:w-18' : 'md:w-[384px]'}`}
    >
      {isCollapsed && (
        <>
          <section className="px-2 py-6">
            <header className="flex items-center justify-center mb-6">
              <Button
                variant="icon"
                className="hidden md:inline-flex p-2 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-accent-500 rounded-lg transition-colors"
                title="Expand the sidebar"
                aria-label="Expand the sidebar"
                onClick={expandSideBar}
              >
                <ArrowRightToLine className="w-5 h-5 text-gray-100" />
              </Button>
            </header>
          </section>
        </>
      )}
      {!isCollapsed && (
        <>
          <section className="p-6">
            <div className="md:hidden mb-4">
              <div className="flex items-center justify-between">
                <Button
                  variant="secondary"
                  aria-label="Close menu"
                  title="Close menu"
                >
                  <CloseButton className="w-5 h-5 text-gray-100" />
                </Button>
              </div>
            </div>
            <div className="flex w-full items-center justify-between mb-6">
              <header className="flex w-full items-center justify-between">
                <Logo />
                <Button
                  variant="icon"
                  className="hidden md:inline-flex p-2 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-accent-500 rounded-lg transition-colors"
                  onClick={collapsedSideBar}
                  title="Minimize sidebar"
                  aria-label="Minimize sidebar"
                >
                  <ArrowLeftToLine className="w-5 h-5 text-gray-100" />
                </Button>
              </header>
            </div>

            <section className="mb-5">
              <form action="">
                <Input
                  name="q"
                  type="text"
                  placeholder="Search for prompts..."
                  autoFocus
                  onChange={handleQueryChange}
                  value={query}
                />
              </form>
            </section>

            <div>
              <Button
                className="w-full"
                size="lg"
                onClick={handleNewPrompt}
                aria-label="New prompt"
                title="New prompt"
              >
                <AddIcon className="w-5 h-5 mr-2" />
                New Prompt
              </Button>
            </div>
          </section>
        </>
      )}

      {prompts.map((prompt) => (
        <div key={prompt.id}>
          <p>{prompt.name}</p>
          <p>{prompt.content}</p>
        </div>
      ))}
    </aside>
  );
};
