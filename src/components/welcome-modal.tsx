'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Only show modal if it's been shown before, not on first visit.
    const hasVisited = localStorage.getItem('ecoAspireVisited');
    if (hasVisited) {
      // Use a timeout to give the page time to load and feel less intrusive
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 1500);
      return () => clearTimeout(timer);
    } else {
      localStorage.setItem('ecoAspireVisited', 'true');
    }
  }, []);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <Sparkles className="h-16 w-16 text-accent animate-pulse" />
          </div>
          <DialogTitle className="text-center font-headline text-3xl font-bold">Welcome Back, Eco-Champion!</DialogTitle>
          <DialogDescription className="text-center text-lg mt-2 text-muted-foreground">
            We're thrilled to see you again. Ready to continue making a difference?
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center pt-4">
          <Button onClick={() => setIsOpen(false)} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">Let's Go!</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
