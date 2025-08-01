
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Settings, Users, PlusCircle, LayoutGrid, Bot, Link2, Sliders, Gem } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { 
  Sidebar,
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  useSidebar,
  SidebarFooter,
  SidebarTrigger
} from '@/components/ui/sidebar';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
    { href: '/dashboard', icon: LayoutGrid, label: 'Meus Formulários' },
    { href: '/dashboard/formulario', icon: PlusCircle, label: 'Novo Formulário' },
    { href: '/dashboard/leads', icon: Users, label: 'Leads' },
    { href: '/dashboard/integrations', icon: Link2, label: 'Integrações' },
    { href: '/dashboard/plan', icon: Gem, label: 'Plano' },
    { href: '/dashboard/settings', icon: Settings, label: 'Configurações' },
];

export function DashboardSidebar() {
    const pathname = usePathname();
    const { state } = useSidebar();
    const isCollapsed = state === 'collapsed';

    return (
        <Sidebar>
          <SidebarHeader>
             <Link href="/dashboard" className="flex items-center gap-3">
                <div className="p-2 bg-primary/20 rounded-lg">
                  <LayoutGrid className="h-6 w-6 text-primary" />
                </div>
                <span 
                  className={cn("font-bold text-xl font-headline transition-opacity duration-200", isCollapsed ? 'opacity-0' : 'opacity-100')}
                >
                  ScriptLead
                </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu className="space-y-2">
              {navItems.map((item) => {
                  const isActive = pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard');
                  return (
                    <SidebarMenuItem key={item.href}>
                      <Tooltip>
                          <TooltipTrigger asChild>
                              <SidebarMenuButton asChild variant={isActive ? 'secondary' : 'ghost'} className={cn(
                                "w-full h-12",
                                !isCollapsed && "pl-6 justify-start",
                                isCollapsed && "!justify-center"
                              )}>
                                  <Link href={item.href}>
                                      <item.icon className="h-5 w-5" />
                                      <span className={cn("transition-opacity duration-200 text-base flex-1 text-left", isCollapsed ? 'opacity-0' : 'opacity-100')}>{item.label}</span>
                                  </Link>
                              </SidebarMenuButton>
                          </TooltipTrigger>
                          <TooltipContent side="right" hidden={!isCollapsed}>
                              {item.label}
                          </TooltipContent>
                      </Tooltip>
                    </SidebarMenuItem>
                  )
              })}
            </SidebarMenu>
          </SidebarContent>
           <SidebarFooter>
            <SidebarTrigger />
          </SidebarFooter>
        </Sidebar>
    );
}
