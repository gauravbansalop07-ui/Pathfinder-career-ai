import { ReactNode } from 'react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { AppSidebar } from './AppSidebar';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar />
        <main className="flex-1 flex flex-col overflow-hidden">
          {/* Mobile header with sidebar trigger */}
          <header className="md:hidden flex items-center h-14 px-4 border-b border-border bg-background/80 backdrop-blur-sm">
            <SidebarTrigger className="mr-3" />
            <span className="font-display font-bold text-gradient-purple">PathFinder</span>
          </header>
          
          {/* Main content */}
          <div className="flex-1 overflow-auto custom-scrollbar">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
