'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Linkedin, Twitter, Github } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-plant');

  return (
    <section id="home" className="relative bg-background pt-32 pb-20 lg:pt-48 lg:pb-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="animate-slide-in-left">
              <h1 className="text-4xl lg:text-6xl font-extrabold font-headline text-gray-900 leading-tight">
                Let's Make Our World <span className="text-primary">Greener</span>
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-xl">
                Join our community to make a difference. Let's work together to build a sustainable future for generations to come.
              </p>
              <Button asChild size="lg" className="mt-8">
                <Link href="/learn">Learn More</Link>
              </Button>
            </div>
          </div>
          <div className="flex justify-center animate-slide-in-right">
            {heroImage && (
                <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    width={500}
                    height={500}
                    className="rounded-full object-cover"
                    data-ai-hint={heroImage.imageHint}
                />
            )}
          </div>
        </div>
      </div>
       <div className="absolute left-4 top-1/2 -translate-y-1/2 hidden lg:flex flex-col gap-6">
            <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
            <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
            <Link href="#" aria-label="Github">
                <Github className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
        </div>
    </section>
  );
}
