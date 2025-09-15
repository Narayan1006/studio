"use client";

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Leaf, Users, Target, CheckCircle, X } from 'lucide-react';

const paths = [
    {
        icon: Leaf,
        title: "Start Your Impact Journey",
        description: [
            "Track your progress with a personal dashboard.",
            "Visualize your environmental contributions.",
            "Unlock badges and see your impact grow."
        ],
        cta: "Choose This Path",
        href: "/dashboard"
    },
    {
        icon: Users,
        title: "Explore Community Forest",
        description: [
            "Join forces with friends and classmates.",
            "Grow a virtual forest with every mission.",
            "See the collective power of community action."
        ],
        cta: "Choose This Path",
        href: "/community"
    },
    {
        icon: Target,
        title: "Take a Challenge",
        description: [
            "Dive into fun, real-world eco-challenges.",
            "Earn points and climb the leaderboard.",
            "Make a tangible difference right away."
        ],
        cta: "Choose This Path",
        href: "/challenges"
    }
]

type PersonalizationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function PersonalizationModal({ open, onOpenChange }: PersonalizationModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl w-full bg-background/80 backdrop-blur-lg border-2 p-12">
        <div className="text-center mb-8">
            <h2 className="text-4xl font-extrabold font-headline">Choose Your Adventure</h2>
            <p className="text-muted-foreground mt-2 text-lg">How would you like to begin your EcoImmerse journey?</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {paths.map(path => (
                 <div key={path.title} className="bg-background/50 border rounded-xl p-6 flex flex-col items-center text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                    <div className="p-4 bg-primary/10 rounded-full mb-4">
                        <path.icon className="h-10 w-10 text-primary" />
                    </div>
                    <h3 className="text-2xl font-bold font-headline mb-4">{path.title}</h3>
                    <ul className="space-y-3 text-muted-foreground flex-grow mb-6">
                        {path.description.map(item => (
                            <li key={item} className="flex items-start gap-3">
                                <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                     <Button asChild className="w-full mt-auto">
                        <Link href={path.href}>{path.cta}</Link>
                    </Button>
                </div>
            ))}
        </div>

        <div className="text-center mt-12">
            <Button variant="link" onClick={() => onOpenChange(false)}>Skip Personalization</Button>
        </div>

        <Button variant="ghost" size="icon" className="absolute top-4 right-4" onClick={() => onOpenChange(false)}>
            <X className="h-6 w-6"/>
        </Button>
      </DialogContent>
    </Dialog>
  );
}
