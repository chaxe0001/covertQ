
'use client';

import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { PanelLeft } from 'lucide-react';
import { useSidebar } from '@/components/ui/sidebar';


function MobileHeader() {
  const { setOpenMobile } = useSidebar();
  return (
    <header className="md:hidden flex items-center h-14 px-4 border-b border-border/20 bg-background/50 backdrop-blur-sm sticky top-0 z-30">
        <Button variant="ghost" size="icon" onClick={() => setOpenMobile(true)}>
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
      <div className="bg-background min-h-screen flex">
        <DashboardSidebar />
        <SidebarInset className="flex-1 flex flex-col">
          <MobileHeader />
          {children}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
