"use client";

import { useState } from 'react';
import DemoModal from '@/components/demo-modal';
import { Button } from '@/components/ui/button';
import { PlayCircle, School } from 'lucide-react';

export default function CtaSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <section className="w-full py-24 lg:py-32 bg-secondary/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-extrabold tracking-tighter sm:text-5xl md:text-6xl font-headline text-gray-900">
              Ready to Make an Impact?
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
              Take the first step in your eco-journey. Explore our interactive demo or get your school involved.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
              <Button
                onClick={() => setIsDemoOpen(true)}
                size="lg"
                className="group bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg transition-transform duration-200 hover:scale-105"
              >
                <PlayCircle className="mr-2 h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
                <span className="relative">Explore Demo</span>
              </Button>
               <Button size="lg" variant="outline" className="bg-background hover:bg-background/80 shadow-lg transition-transform duration-200 hover:scale-105">
                For Schools <School className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>
      <DemoModal open={isDemoOpen} onOpenChange={setIsDemoOpen} />
    </>
  );
}
