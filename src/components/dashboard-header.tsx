'use client';

import { Button } from '@/components/ui/button';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { Plus } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';


type DashboardHeaderProps = {
  title: string;
};

export function DashboardHeader({ title }: DashboardHeaderProps) {
  const { isMobile } = useSidebar();
  
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm border-b p-4 flex items-center justify-between h-16">
      <div className="flex items-center gap-2">
        {isMobile && <SidebarTrigger />}
        <h1 className="text-2xl font-bold font-headline tracking-tight">{title}</h1>
      </div>
      <Button>
        <Plus className="mr-2 h-4 w-4" />
        Ajouter un projet
      </Button>
    </header>
  );
}
