import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === "hero-background");

  return (
    <main className="flex flex-col min-h-screen">
      <div className="relative flex-1 flex flex-col items-center justify-center text-center p-4">
        {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover -z-10 brightness-50"
              data-ai-hint={heroImage.imageHint}
              priority
            />
        )}
        <div className="bg-black/30 backdrop-blur-sm p-8 rounded-xl shadow-2xl text-white max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-headline font-bold tracking-tight">
            Hiker's Watch
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-neutral-200">
            Your ultimate companion for mountain adventures. Get real-time weather forecasts, interactive trail maps, and an emergency SOS feature, all in one place.
          </p>
          <div className="mt-8 flex justify-center">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/dashboard">
                Explore Dashboard <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
      <footer className="w-full p-4 text-center text-xs text-neutral-400/50 bg-background/10 backdrop-blur-sm">
        <p>Built for the modern adventurer.</p>
      </footer>
    </main>
  );
}
