"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Monitor, Smartphone, Trees, Users, Award } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type InteractiveHeroProps = {
    onContinue: () => void;
};

const experiencePaths = [
    {
        icon: Monitor,
        title: "Desktop Experience",
        description: "Optimized for large screens, offering a full, immersive 3D experience.",
        recommendation: "Recommended for desktops",
    },
    {
        icon: Smartphone,
        title: "Mobile Experience",
        description: "A streamlined, touch-friendly interface for on-the-go impact.",
        recommendation: "Recommended for mobile & tablets",
    }
]

const mainActions = [
    {
        icon: Trees,
        label: "Start Your Impact",
        href: "/dashboard"
    },
    {
        icon: Users,
        label: "Explore Community Forest",
        href: "/community"
    },
    {
        icon: Award,
        label: "Take a Challenge",
        href: "/challenges"
    }
]

export default function InteractiveHero({ onContinue }: InteractiveHeroProps) {
    const [selectedPath, setSelectedPath] = useState<string | null>(null);

    return (
        <section className="relative w-full min-h-[calc(100vh-5rem)] flex flex-col justify-center items-center py-20 px-4 md:px-6 bg-background">
             {/* Background shapes */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute w-64 h-64 bg-primary/5 rounded-full -top-16 -left-16"></div>
                <div className="absolute w-48 h-48 bg-accent/10 rounded-full -bottom-24 right-10"></div>
                <div className="absolute w-32 h-32 border-2 border-secondary top-1/4 right-1/4"></div>
            </div>

            <div className="relative z-10 text-center max-w-4xl mx-auto">
                <div className="inline-block bg-secondary/50 text-primary font-semibold px-4 py-2 rounded-full text-sm mb-4">
                    Welcome to EcoAspire!
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-gray-900 font-headline">
                    Your Journey to a Greener World Begins Here.
                </h1>
                <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-muted-foreground">
                    Choose your experience to start making an impact. Say 'Hello' to begin your voice-guided journey.
                </p>
            </div>

            <div className="relative z-10 grid md:grid-cols-2 gap-8 mt-16 max-w-4xl w-full">
                {experiencePaths.map(path => (
                    <div
                        key={path.title}
                        className={cn(
                            "bg-card border-2 p-8 rounded-2xl text-center cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-2",
                            selectedPath === path.title ? "border-primary shadow-2xl -translate-y-2" : "border-border"
                        )}
                        onClick={() => setSelectedPath(path.title)}
                    >
                        <div className="flex justify-center mb-6">
                            <div className="w-20 h-20 bg-secondary flex items-center justify-center rounded-full">
                                <path.icon className="w-10 h-10 text-primary" />
                            </div>
                        </div>
                        <h3 className="text-2xl font-bold font-headline mb-2">{path.title}</h3>
                        <p className="text-muted-foreground mb-4">{path.description}</p>
                        <div className="text-sm font-semibold text-primary">{path.recommendation}</div>
                    </div>
                ))}
            </div>
            
            <div className="relative z-10 w-full max-w-4xl mt-16 text-center">
                 <Button size="lg" className="h-14 text-xl group" disabled={!selectedPath} onClick={onContinue}>
                    Continue <ArrowRight className="ml-3 h-6 w-6 transition-transform group-hover:translate-x-1" />
                </Button>
            </div>

            <div className="relative z-10 grid sm:grid-cols-3 gap-6 mt-24 max-w-4xl w-full">
                {mainActions.map(action => (
                     <Link href={action.href} key={action.label} passHref>
                        <Button variant="outline" size="lg" className="w-full h-16 text-lg justify-start group bg-card hover:bg-secondary/50 hover:border-primary border-2">
                           <div className="w-10 h-10 bg-secondary/70 flex items-center justify-center rounded-lg mr-4">
                             <action.icon className="w-6 h-6 text-primary transition-transform group-hover:scale-110" />
                           </div>
                           <span className="font-semibold">{action.label}</span>
                        </Button>
                    </Link>
                ))}
            </div>

        </section>
    )
}
