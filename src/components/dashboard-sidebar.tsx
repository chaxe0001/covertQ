
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Settings, Users, PlusCircle, LayoutGrid, Bot, Link2, Sliders, Gem, Code, PanelLeft, LogOut } from 'lucide-react';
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
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
    { href: '/dashboard', icon: LayoutGrid, label: 'Meus Formulários' },
    { href: '/dashboard/leads', icon: Users, label: 'Leads' },
    { href: '/dashboard/integrations', icon: Link2, label: 'Integrações' },
    { href: '/dashboard/plan', icon: Gem, label: 'Plano' },
    { href: '/dashboard/settings', icon: Settings, label: 'Configurações' },
];

export function DashboardSidebar() {
    const pathname = usePathname();
    const { state, isMobile, setOpenMobile } = useSidebar();
    const isCollapsed = state === 'collapsed';

    const handleLinkClick = () => {
        if (isMobile) {
            setOpenMobile(false);
        }
    }

    return (
        <Sidebar>
          <SidebarHeader>
             <div className="flex items-center justify-between">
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
                <div className="md:hidden">
                    <SidebarTrigger />
                </div>
             </div>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu className="space-y-2">
              {navItems.map((item) => {
                  const isActive = (item.href === '/dashboard' && pathname === item.href) || (item.href !== '/dashboard' && pathname.startsWith(item.href));
                  return (
                    <SidebarMenuItem key={item.href}>
                      <Tooltip>
                          <TooltipTrigger asChild>
                              <SidebarMenuButton asChild variant={isActive ? 'secondary' : 'ghost'} className={cn("w-full h-12", isCollapsed ? 'justify-center' : 'justify-start pl-4')}>
                                  <Link href={item.href} className="flex items-center gap-2" onClick={handleLinkClick}>
                                      <item.icon className="h-5 w-5 shrink-0" />
                                      <span className={cn(isCollapsed ? "sr-only" : "flex-1 text-left")}>{item.label}</span>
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
             <SidebarMenuItem>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <SidebarMenuButton asChild variant={'ghost'} className={cn("w-full h-12", isCollapsed ? 'justify-center' : 'justify-start pl-4')}>
                            <Link href="/" className="flex items-center gap-2" onClick={handleLinkClick}>
                                <LogOut className="h-5 w-5 shrink-0" />
                                <span className={cn(isCollapsed ? "sr-only" : "flex-1 text-left")}>Sair</span>
                            </Link>
                        </SidebarMenuButton>
                    </TooltipTrigger>
                    <TooltipContent side="right" hidden={!isCollapsed}>
                        Sair
                    </TooltipContent>
                </Tooltip>
             </SidebarMenuItem>
            <SidebarTrigger className="hidden md:flex"/>
          </SidebarFooter>
        </Sidebar>
    );
}
