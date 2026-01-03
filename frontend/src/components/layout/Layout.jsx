import React from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { useSidebar } from '@/contexts/SidebarContext';
import { cn } from '@/lib/utils';

export function Layout({ children }) {
  const { isOpen } = useSidebar();
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Sidebar />
      <main 
        className={cn(
            "pt-14 transition-all duration-200 ease-in-out",
            // On desktop: margin left depends on sidebar state
            // On mobile: no margin
            "md:ml-[72px]", 
            isOpen && "md:ml-[240px]"
        )}
      >
        {children}
      </main>
    </div>
  );
}
