
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FileText, Settings, Users, PlusCircle, LayoutGrid, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

const navItems = [
    { href: '/dashboard', icon: LayoutGrid, label: 'Meus Formulários' },
    { href: '/dashboard/formulario', icon: FileText, label: 'Novo Formulário' },
    { href: '/dashboard/leads', icon: Users, label: 'Leads' },
    { href: '/dashboard/settings', icon: Settings, label: 'Configurações' },
];

export function DashboardSidebar() {
    const pathname = usePathname();

    return (
        <aside className="fixed left-0 top-0 h-screen w-16 lg:w-64 bg-background border-r border-border/20 flex flex-col transition-all duration-300 ease-in-out z-20">
            <TooltipProvider>
                <div className="flex items-center justify-center lg:justify-start lg:pl-6 h-16 border-b border-border/20">
                    <Link href="/dashboard" className="flex items-center gap-2">
                        <Bot className="h-6 w-6 text-primary" />
                        <span className="hidden lg:inline font-bold text-lg font-headline">LeadPlug</span>
                    </Link>
                </div>
                <nav className="flex-1 px-2 lg:px-4 py-4 space-y-2">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard');
                        
                        if (item.href === '/dashboard/formulario') {
                           return (
                             <Tooltip key={item.href} delayDuration={0}>
                                <TooltipTrigger asChild>
                                    <Button
                                        asChild
                                        variant={'default'}
                                        className="w-full justify-center lg:justify-start bg-primary/90 hover:bg-primary glow-effect"
                                    >
                                        <Link href={item.href}>
                                            <PlusCircle className="h-5 w-5" />
                                            <span className="hidden lg:inline ml-4">{item.label}</span>
                                        </Link>
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent side="right" className="flex items-center gap-4 lg:hidden">
                                    {item.label}
                                </TooltipContent>
                            </Tooltip>
                           )
                        }

                        return (
                            <Tooltip key={item.href} delayDuration={0}>
                                <TooltipTrigger asChild>
                                    <Button
                                        asChild
                                        variant={isActive ? 'secondary' : 'ghost'}
                                        className="w-full justify-center lg:justify-start"
                                    >
                                        <Link href={item.href}>
                                            <item.icon className="h-5 w-5" />
                                            <span className="hidden lg:inline ml-4">{item.label}</span>
                                        </Link>
                                    </Button>
                                </TooltipTrigger>
                                <TooltipContent side="right" className="flex items-center gap-4 lg:hidden">
                                    {item.label}
                                </TooltipContent>
                            </Tooltip>
                        );
                    })}
                </nav>
            </TooltipProvider>
        </aside>
    );
}
