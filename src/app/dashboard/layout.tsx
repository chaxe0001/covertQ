
import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="bg-background min-h-screen">
        <DashboardSidebar />
        <main className="pl-0 md:pl-16 lg:pl-64 transition-all duration-300 ease-in-out">
            <div className="p-4 sm:p-6 lg:p-8">
                {children}
            </div>
        </main>
      </div>
    </SidebarProvider>
  );
}
