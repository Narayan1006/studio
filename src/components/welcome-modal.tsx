'use client';

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles } from 'lucide-react';

type WelcomeModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function WelcomeModal({ open, onOpenChange }: WelcomeModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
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
          <Button onClick={() => onOpenChange(false)} size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">Let's Go!</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
