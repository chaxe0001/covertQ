
'use client';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarProvider, useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { PanelLeft } from 'lucide-react';

function MobileHeader() {
  const { toggleSidebar } = useSidebar();
  return (
    <header className="md:hidden flex items-center h-14 px-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-30 shrink-0">
        <Button variant="ghost" size="icon" onClick={() => toggleSidebar()}>
          <PanelLeft className="h-5 w-5" />
        </Button>
    </header>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="relative flex h-screen w-screen overflow-hidden">
        <DashboardSidebar />
        <div className="flex-1 flex flex-col min-h-0">
          <MobileHeader />
          <main className="flex-1 flex flex-col min-h-0">
            {children}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
