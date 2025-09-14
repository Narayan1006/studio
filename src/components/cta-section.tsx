"use client";

import { useState } from 'react';
import DemoModal from '@/components/demo-modal';
import { Button } from '@/components/ui/button';
import { PlayCircle } from 'lucide-react';

export default function CtaSection() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <section className="w-full py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
              Ready to Make an Impact?
            </h2>
            <p className="mt-4 text-muted-foreground md:text-xl/relaxed">
              Take the first step in your eco-journey. Our interactive demo is a fun, engaging way to learn and contribute.
            </p>
            <div className="mt-8 flex justify-center">
              <Button
                onClick={() => setIsDemoOpen(true)}
                className="group relative inline-flex h-14 items-center justify-center overflow-hidden rounded-full bg-accent px-10 py-3 font-medium text-accent-foreground transition-all duration-300 ease-in-out hover:shadow-2xl hover:shadow-accent/50"
                style={{
                  boxShadow: '0 4px 15px 0 rgba(121, 85, 72, 0.4), 0 1px 4px 0 rgba(121, 85, 72, 0.3)',
                }}
              >
                <PlayCircle className="mr-2 h-6 w-6 transition-transform duration-300 group-hover:rotate-12" />
                <span className="relative">Explore Demo</span>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <DemoModal open={isDemoOpen} onOpenChange={setIsDemoOpen} />
    </>
  );
}
