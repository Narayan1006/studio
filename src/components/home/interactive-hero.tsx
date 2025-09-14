'use client';

import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Leaf, Users, Target, CheckCircle, Mic } from 'lucide-react';
import Link from 'next/link';

const InteractiveHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const createParticle = () => {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 5 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.animation = `float ${Math.random() * 10 + 10}s linear infinite`;
      container.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 20000);
    };

    const interval = setInterval(createParticle, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} className="relative flex h-[calc(100vh)] min-h-[700px] w-full flex-col items-center justify-center overflow-hidden bg-background pt-20">
      {/* Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
          <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[80%] bg-accent/20 rounded-full filter blur-3xl opacity-50" />
          <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[80%] bg-primary/10 rounded-full filter blur-3xl opacity-50" />
          <div 
            className="absolute top-[5%] left-[5%] w-[80%] h-[70%] bg-accent/30 rounded-[50%_50%_30%_70%/60%_40%_60%_40%]"
            style={{transform: 'rotate(-20deg)'}}
          />
           <div 
            className="absolute bottom-[10%] right-[5%] w-[70%] h-[60%] bg-primary/20 rounded-[80%_20%_70%_30%/50%_50%_50%_50%]"
            style={{transform: 'rotate(15deg)'}}
          />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
          <CheckCircle className="h-8 w-8 text-primary" />
        </div>
        <h1 className="text-4xl font-extrabold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl font-headline">
          Every Action Creates
          <br />
          <span className="text-destructive">Ripples of Change</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Transform your environmental impact through immersive experiences, community challenges, and real-time visualization of your contribution to a sustainable future.
        </p>
        <div className="mt-8 flex items-center justify-center gap-2 text-base font-medium text-accent">
          <Mic className="h-5 w-5" />
          <span>Say "Hello" to begin your journey</span>
        </div>
      </div>

      <div className="absolute bottom-10 left-0 right-0 z-20 px-4">
        <div className="container mx-auto flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto text-base">
                <Link href="/dashboard">
                    <Leaf className="mr-2 h-5 w-5" />
                    Start Your Impact Journey
                </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="w-full sm:w-auto bg-background/70 backdrop-blur-sm text-base">
                <Link href="/community">
                    <Users className="mr-2 h-5 w-5" />
                    Explore Community Forest
                </Link>
            </Button>
            <Button asChild size="lg" variant="destructive" className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-base">
                <Link href="/challenges">
                    <Target className="mr-2 h-5 w-5" />
                    Take a Challenge
                </Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default InteractiveHero;
