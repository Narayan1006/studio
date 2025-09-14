"use client";

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardContent, CardTitle } from '@/components/ui/card';
import { Leaf, Users, Crosshair, CheckCircle, X } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type PersonalizationModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const paths = [
    {
        icon: Leaf,
        title: "Start Your Impact Journey",
        href: "/dashboard",
        benefits: [
            "Track your personal eco-points",
            "Visualize your real-world impact",
            "Earn badges for your achievements"
        ]
    },
    {
        icon: Users,
        title: "Explore Community Forest",
        href: "/community",
        benefits: [
            "See the collective impact of all users",
            "Watch the virtual forest grow with each action",
            "Get inspired by community milestones"
        ]
    },
    {
        icon: Crosshair,
        title: "Take a Challenge",
        href: "/challenges",
        benefits: [
            "Join fun, impactful eco-challenges",
            "Compete with friends and other schools",
            "Earn points and climb the leaderboard"
        ]
    }
]

export default function PersonalizationModal({ open, onOpenChange }: PersonalizationModalProps) {
    const router = useRouter();

    const handlePathSelection = (href: string) => {
        onOpenChange(false);
        router.push(href);
    }
    
    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="max-w-6xl w-full bg-transparent border-none shadow-none p-0">
             <div className="relative bg-background/80 backdrop-blur-lg rounded-2xl p-8 md:p-12 shadow-2xl border">
                <Button variant="ghost" size="icon" className="absolute top-4 right-4 text-muted-foreground" onClick={() => onOpenChange(false)}>
                    <X className="h-6 w-6"/>
                    <span className="sr-only">Close</span>
                </Button>

                <div className="text-center mb-12">
                    <h2 className="text-4xl font-extrabold font-headline">Choose Your Path</h2>
                    <p className="text-muted-foreground mt-2 text-lg">How would you like to begin your EcoAspire journey?</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {paths.map(path => (
                        <Card key={path.title} className="flex flex-col text-center shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                           <CardHeader className="items-center">
                             <div className="w-20 h-20 bg-secondary flex items-center justify-center rounded-full mb-4">
                                <path.icon className="w-10 h-10 text-primary" />
                             </div>
                             <CardTitle className="text-2xl font-bold font-headline">{path.title}</CardTitle>
                           </CardHeader>
                           <CardContent className="flex flex-col flex-grow">
                             <ul className="space-y-3 text-muted-foreground text-left mb-8 flex-grow">
                                {path.benefits.map(benefit => (
                                    <li key={benefit} className="flex items-start">
                                        <CheckCircle className="h-5 w-5 text-primary mr-3 mt-0.5 shrink-0"/>
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                             </ul>
                             <Button size="lg" className="w-full h-12 text-lg font-semibold" onClick={() => handlePathSelection(path.href)}>
                                Choose This Path
                             </Button>
                           </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Button variant="link" onClick={() => onOpenChange(false)}>
                        Skip Personalization
                    </Button>
                </div>
             </div>
          </DialogContent>
        </Dialog>
    );
}
