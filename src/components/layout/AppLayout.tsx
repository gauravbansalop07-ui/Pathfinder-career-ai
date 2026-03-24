import { ReactNode } from 'react';
import { AppTopbar } from './AppTopbar';

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col w-full bg-background text-foreground">
      <AppTopbar />
      <main className="flex-1 flex flex-col w-full h-[calc(100vh-4rem)] max-h-[calc(100vh-4rem)]">
        {/* Main content area */}
        <div className="flex-1 overflow-auto custom-scrollbar">
          {children}
        </div>
      </main>
    </div>
  );
}
