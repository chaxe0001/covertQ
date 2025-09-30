
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, LayoutGrid, Flame, Video, GitBranch, Zap, BarChart2, Gem, LogOut, TestTube } from 'lucide-react';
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
} from '@/components/ui/sidebar';
import { Tooltip, TooltipProvider, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
    { href: '/dashboard', icon: LayoutGrid, label: 'Dashboard' },
    { href: '/dashboard/heatmaps', icon: Flame, label: 'Heatmaps' },
    { href: '/dashboard/sessions', icon: Video, label: 'Sessões' },
    { href: '/dashboard/ab-tests', icon: GitBranch, label: 'Testes A/B' },
    // { href: '/dashboard/automations', icon: Zap, label: 'Automações' },
    // { href: '/dashboard/analytics', icon: BarChart2, label: 'Analytics' },
    { href: '/dashboard/settings', icon: Settings, label: 'Configurações' },
    { href: '/dashboard/plan', icon: Gem, label: 'Meu Plano' },
    { href: '/test-page', icon: TestTube, label: 'Página de Teste' }, // Adicionado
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
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary"><path d="M12 2L2 7V17L12 22L22 17V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M12 12V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M22 7L12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M17 4.5L7 9.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <span 
                    className={cn("font-bold text-xl font-headline transition-opacity duration-200", isCollapsed ? 'opacity-0' : 'opacity-100')}
                    >
                    ConvertIQ
                    </span>
                </Link>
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
                            <Link href={item.href} onClick={handleLinkClick}>
                                <SidebarMenuButton variant={isActive ? 'secondary' : 'ghost'} className={cn("w-full h-12", isCollapsed ? 'justify-center' : 'justify-start pl-4')}>
                                    <item.icon className="h-5 w-5 shrink-0" />
                                    <span className={cn(isCollapsed ? "sr-only" : "flex-1 text-left")}>{item.label}</span>
                                </SidebarMenuButton>
                            </Link>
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
                        <Link href="/login" onClick={handleLinkClick}>
                            <SidebarMenuButton variant="ghost" className={cn("w-full h-12", isCollapsed ? 'justify-center' : 'justify-start pl-4')}>
                                <LogOut className="h-5 w-5 shrink-0" />
                                <span className={cn(isCollapsed ? "sr-only" : "flex-1 text-left")}>Sair</span>
                            </SidebarMenuButton>
                        </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right" hidden={!isCollapsed}>
                        Sair
                    </TooltipContent>
                 </Tooltip>
            </SidebarMenuItem>
          </SidebarFooter>
        </Sidebar>
    );
}

    