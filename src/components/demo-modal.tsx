"use client";

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ArrowRight, X } from 'lucide-react';

const quizSteps = [
  {
    question: "What's the most effective way to reduce your carbon footprint?",
    options: ["Recycling", "Using public transport", "Reducing meat consumption", "Turning off lights"],
    answer: "Reducing meat consumption",
  },
  {
    question: "How many liters of water can a single leaky faucet waste per day?",
    options: ["Up to 10 liters", "Up to 50 liters", "Up to 100 liters", "Up to 200 liters"],
    answer: "Up to 100 liters",
  },
  {
    question: "Which of these is not a renewable energy source?",
    options: ["Solar", "Wind", "Natural Gas", "Hydroelectric"],
    answer: "Natural Gas",
  },
];

type DemoModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function DemoModal({ open, onOpenChange }: DemoModalProps) {
  const [step, setStep] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  const progress = ((step + 1) / (quizSteps.length + 1)) * 100;
  const isQuizFinished = step >= quizSteps.length;

  const handleNext = () => {
    if (isQuizFinished) {
      handleClose();
      return;
    }
    setStep(prev => prev + 1);
    setSelectedAnswer(null);
  };
  
  const handleClose = () => {
    onOpenChange(false);
    setTimeout(() => {
        setStep(0);
        setSelectedAnswer(null);
    }, 300);
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="flex h-screen w-screen max-w-none flex-col gap-0 border-0 bg-background/95 p-0 backdrop-blur-sm sm:rounded-none">
        <div className="container mx-auto flex h-full max-w-4xl flex-col p-4 md:p-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <Progress value={progress} className="w-full" />
            </div>
            <Button variant="ghost" size="icon" className="ml-4 shrink-0" onClick={handleClose}>
              <X className="h-6 w-6" />
              <span className="sr-only">Close</span>
            </Button>
          </div>

          <div className="flex flex-1 flex-col items-center justify-center text-center">
            {isQuizFinished ? (
              <div className="animate-in fade-in-50 slide-in-from-bottom-10 duration-500">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Congratulations!</h2>
                <p className="mt-4 text-muted-foreground md:text-xl">You've completed the EcoImmerse demo. You're on your way to becoming an Eco-Champion!</p>
                <Button onClick={handleClose} className="mt-8 bg-primary text-primary-foreground hover:bg-primary/90">
                  Finish
                </Button>
              </div>
            ) : (
              <div className="w-full animate-in fade-in-50 slide-in-from-bottom-10 duration-500">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl font-headline">
                    {quizSteps[step].question}
                  </DialogTitle>
                  <DialogDescription className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
                    Select the correct option below.
                  </DialogDescription>
                </DialogHeader>
                <RadioGroup
                  className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
                  value={selectedAnswer ?? undefined}
                  onValueChange={setSelectedAnswer}
                >
                  {quizSteps[step].options.map((option) => (
                    <Label
                      key={option}
                      className={`flex cursor-pointer items-center justify-center rounded-lg border-2 p-6 text-lg font-medium transition-colors hover:bg-secondary/50 ${selectedAnswer === option ? 'border-primary bg-secondary' : 'border-border'}`}
                    >
                      <RadioGroupItem value={option} id={option} className="sr-only" />
                      {option}
                    </Label>
                  ))}
                </RadioGroup>
                <div className="mt-10 flex justify-center">
                  <Button onClick={handleNext} disabled={!selectedAnswer} size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Next Question <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
