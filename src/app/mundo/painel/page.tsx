
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function RemovedPage() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
            <p className="text-lg">Esta página foi removida.</p>
            <Link href="/" passHref>
                <Button className="mt-4">Voltar ao Início</Button>
            </Link>
        </div>
    );
}
