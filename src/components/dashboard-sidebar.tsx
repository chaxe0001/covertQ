
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Settings, Users, PlusCircle, LayoutGrid, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  Sidebar,
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar
} from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
    { href: '/dashboard', icon: LayoutGrid, label: 'Meus Formulários' },
    { href: '/dashboard/leads', icon: Users, label: 'Leads' },
    { href: '/dashboard/settings', icon: Settings, label: 'Configurações' },
];

export function DashboardSidebar() {
    const pathname = usePathname();
    const { state } = useSidebar();

    return (
        <Sidebar collapsible="icon">
          <SidebarHeader>
             <Link href="/dashboard" className="flex items-center gap-2">
                <Bot className="h-6 w-6 text-primary" />
                <span 
                  className={cn("font-bold text-lg font-headline transition-opacity duration-200", state === 'collapsed' ? 'opacity-0' : 'opacity-100')}
                >
                  LeadPlug
                </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
               <SidebarMenuItem>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button
                          asChild
                          variant={'default'}
                          className="w-full justify-center lg:justify-start bg-primary/90 hover:bg-primary glow-effect"
                      >
                          <Link href={'/dashboard/formulario'}>
                              <PlusCircle className="h-5 w-5" />
                              <span className={cn("transition-opacity duration-200", state === 'collapsed' ? 'lg:opacity-0' : 'lg:opacity-100 ml-4')}>Novo Formulário</span>
                          </Link>
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent side="right" hidden={state !== 'collapsed'}>
                       Novo Formulário
                    </TooltipContent>
                  </Tooltip>
              </SidebarMenuItem>
              {navItems.map((item) => {
                  const isActive = pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard');
                  return (
                    <SidebarMenuItem key={item.href}>
                      <SidebarMenuButton asChild variant={isActive ? 'secondary' : 'ghost'} className="w-full justify-center lg:justify-start">
                         <Link href={item.href}>
                            <item.icon className="h-5 w-5" />
                             <span className={cn("transition-opacity duration-200", state === 'collapsed' ? 'lg:opacity-0' : 'lg:opacity-100 ml-4')}>{item.label}</span>
                         </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
              })}
            </SidebarMenu>
          </SidebarContent>
        </Sidebar>
    );
}
