'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

export default function WelcomeModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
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
      <DialogContent>
        <DialogHeader>
          <div className="flex justify-center mb-4">
            <Sparkles className="h-12 w-12 text-primary animate-pulse" />
          </div>
          <DialogTitle className="text-center font-headline text-2xl">Welcome Back, Eco-Champion!</DialogTitle>
          <DialogDescription className="text-center text-lg mt-2">
            We're thrilled to see you again. Ready to continue making a difference?
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center mt-4">
          <Button onClick={() => setIsOpen(false)} className="bg-primary hover:bg-primary/90 text-primary-foreground">Let's Go!</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
