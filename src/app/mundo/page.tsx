
'use client';

import { useSearchParams } from 'next/navigation';
import { useEffect, useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import { generateTransformation, type TransformationOutput } from '@/ai/flows/transformation-flow';
import { DynamicBackground } from '@/components/dynamic-background';
import { Button } from '@/components/ui/button';
import { Loader2, Palette, Waves, Music, Fingerprint } from 'lucide-react';

function MundoContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const desire = searchParams.get('desejo');
  const [transformation, setTransformation] = useState<TransformationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (desire) {
      generateTransformation({ desire })
        .then(setTransformation)
        .catch((err) => {
          console.error(err);
          setError('Houve um erro ao iniciar a transformação. Tente novamente.');
        });
    } else {
        router.push('/');
    }
  }, [desire, router]);

  const handleStart = () => {
    if (desire) {
        router.push(`/mundo/painel?desejo=${encodeURIComponent(desire)}`);
    } else {
        router.push('/');
    }
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-center p-4">
        <p className="text-destructive text-lg">{error}</p>
        <Button onClick={() => window.location.href = '/'} className="mt-4">Voltar ao Início</Button>
      </div>
    );
  }

  if (!transformation) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-lg animate-pulse">Ativando portal...</p>
      </div>
    );
  }
  
  const { worldName, welcomeMessage, instruction, colorPalette, visualAndSoundEffects } = transformation;

  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden p-4 text-center">
      <main className="z-10 flex flex-1 flex-col items-center justify-center animate-fade-in-up">
        <p className="text-primary font-bold tracking-widest">
        &#x1F513; Portal ativado: Iniciando transformação em {desire}...
        </p>

        {worldName && (
          <h1 className="text-4xl md:text-6xl font-bold font-headline mt-4">
            {worldName}
          </h1>
        )}

        <p className="mt-8 max-w-2xl text-lg md:text-xl text-foreground/80">
          {welcomeMessage}
        </p>

        <Button size="lg" className="mt-12 glow-effect animate-pulse" onClick={handleStart}>
            <Fingerprint className="mr-2" />
            {instruction}
        </Button>

        <div className="mt-16 w-full max-w-3xl rounded-xl border border-border/10 bg-background/20 p-6 backdrop-blur-sm">
            <h3 className="font-headline text-xl font-bold">Diretrizes do Mundo</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4 text-left">
                <div className="flex items-start gap-3">
                    <Palette className="h-5 w-5 text-primary mt-1" />
                    <div>
                        <h4 className="font-bold">Paleta Visual</h4>
                        <p className="text-sm text-muted-foreground">{colorPalette}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <Waves className="h-5 w-5 text-primary mt-1" />
                    <div>
                        <h4 className="font-bold">Efeitos Visuais</h4>
                        <p className="text-sm text-muted-foreground">{visualAndSoundEffects.split('Efeitos sonoros:')[0]}</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <Music className="h-5 w-5 text-primary mt-1" />
                     <div>
                        <h4 className="font-bold">Efeitos Sonoros</h4>
                        <p className="text-sm text-muted-foreground">{visualAndSoundEffects.split('Efeitos sonoros:')[1] || 'Nenhum'}</p>
                    </div>
                </div>
            </div>
        </div>
      </main>
      <DynamicBackground />
    </div>
  );
}


export default function MundoPage() {
    return (
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center min-h-screen">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4 text-lg">Carregando seu mundo...</p>
            </div>
        }>
            <MundoContent />
        </Suspense>
    )
}
