'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight, Leaf } from 'lucide-react';
import DemoModal from './demo-modal';

export default function Hero() {
    const [isDemoOpen, setIsDemoOpen] = useState(false);

    return (
        <>
            <section className="relative h-screen w-full">
                <div className="absolute inset-0 z-0">
                    <Image
                        src="https://picsum.photos/seed/hero-bg/1920/1080"
                        alt="A lush green valley with a river flowing through it, transitioning into a polluted city skyline"
                        fill
                        className="object-cover"
                        data-ai-hint="valley city"
                        priority
                    />
                     <div className="absolute inset-0 bg-gradient-to-t from-sky-200/30 to-sky-400/50 z-10" />
                </div>
                
                <div className="relative z-20 flex h-full items-center justify-center">
                    <div className="container px-4 md:px-6">
                        <div className="mx-auto max-w-4xl text-center">
                             <div className="animation-pulse inline-block rounded-lg bg-background/80 px-4 py-2 text-sm text-primary border border-primary/20 shadow-md">
                                Welcome to EcoAspire
                            </div>
                            <h1 className="mt-4 text-5xl font-extrabold tracking-tight text-gray-900 sm:text-6xl md:text-8xl font-headline">
                                Grow with EcoAspire
                            </h1>
                            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-700 font-medium">
                                A gamified learning platform for students to understand and improve our world. Turn knowledge into real-world impact.
                            </p>
                            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
                                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group" onClick={() => setIsDemoOpen(true)}>
                                    Join a Challenge <Leaf className="ml-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                                </Button>
                                <Button size="lg" variant="outline" className="text-foreground border-foreground/50 hover:bg-background/80 group">
                                    Explore Your Impact <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <DemoModal open={isDemoOpen} onOpenChange={setIsDemoOpen} />
        </>
    );
}
