'use client';

import React, { useRef } from 'react';
import { useScrollProgress } from '@/hooks/use-scroll-progress';
import { Wind, Sun, Droplets } from 'lucide-react';

const GrowingTree = ({ progress }: { progress: number }) => {
    return (
        <svg viewBox="0 0 100 200" className="w-full h-full" preserveAspectRatio="xMidYMax meet">
            <g transform="translate(50, 200) scale(1, -1)">
                {/* Trunk */}
                <path
                    d="M 0,0 C 5,50 5,100 0,180"
                    stroke="hsl(var(--accent))"
                    fill="none"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="animation-unfurl"
                    style={{ animationDelay: '0s', animationDuration: '4s', strokeDashoffset: 1 - progress > 0.5 ? 1000 : 1000 * (1 - (progress - 0.5) * 2) }}
                />
                {/* Branches */}
                <path
                    d="M 0,80 C 20,90 40,120 50,140"
                    stroke="hsl(var(--primary))"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    style={{ opacity: progress > 0.7 ? 1 : 0, transition: 'opacity 0.5s', transitionDelay: '0.2s' }}
                />
                 <path
                    d="M 0,110 C -20,120 -40,150 -50,170"
                    stroke="hsl(var(--primary))"
                    fill="none"
                    strokeWidth="5"
                    strokeLinecap="round"
                    style={{ opacity: progress > 0.8 ? 1 : 0, transition: 'opacity 0.5s', transitionDelay: '0.4s' }}
                />
                <circle cx="50" cy="140" r="15" fill="hsl(var(--primary))" style={{ opacity: progress > 0.85 ? 0.8 : 0, transition: 'opacity 0.5s', transitionDelay: '0.6s' }}/>
                <circle cx="-50" cy="170" r="20" fill="hsl(var(--primary))" style={{ opacity: progress > 0.9 ? 0.8 : 0, transition: 'opacity 0.5s', transitionDelay: '0.8s' }}/>
                 <circle cx="0" cy="180" r="25" fill="hsl(var(--primary))" style={{ opacity: progress > 0.95 ? 0.8 : 0, transition: 'opacity 0.5s', transitionDelay: '1s' }}/>
            </g>
        </svg>
    )
}

const StatCard = ({ icon: Icon, title, value, progress, threshold }: any) => {
    const isVisible = progress > threshold;
    return (
        <div className={`flex items-center gap-4 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary">
                <Icon className="h-6 w-6 text-secondary-foreground" />
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    )
}

export default function ScrollStory() {
    const storyRef = useRef<HTMLDivElement>(null);
    const progress = useScrollProgress(storyRef);

    // Dynamic background color from polluted grey-brown to lush green
    const bg_r = 88 + (123 - 88) * progress;
    const bg_s = 10 + (44 - 10) * progress;
    const bg_l = 80 + (39 - 80) * progress;
    const bgColor = `hsl(${bg_r}, ${bg_s}%, ${bg_l}%)`;

    return (
        <section id="story" ref={storyRef} className="relative h-[300vh] w-full">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <div 
                    className="absolute inset-0 transition-colors duration-200"
                    style={{ backgroundColor: progress < 0.2 ? 'hsl(30, 10%, 85%)' : progress > 0.8 ? 'hsl(123, 44%, 90%)' : 'hsl(88, 51%, 95%)' }}
                ></div>

                <div className="container mx-auto grid h-full grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-6">
                    <div className="relative z-10">
                        <h2
                            className={`font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl transition-opacity duration-500 ${
                                progress > 0.1 && progress < 0.5 ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            From a single seed...
                        </h2>
                        <p
                            className={`mt-4 text-muted-foreground md:text-xl/relaxed transition-opacity duration-500 ${
                                progress > 0.15 && progress < 0.5 ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            Every great forest starts with one. Your journey on EcoImmerse is the same. Each action, no matter how small, plants a seed for a greener future.
                        </p>

                        <h2
                            className={`font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl transition-opacity duration-500 absolute top-0 ${
                                progress >= 0.5 ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            ...to a thriving ecosystem.
                        </h2>
                        <p
                            className={`mt-4 text-muted-foreground md:text-xl/relaxed transition-opacity duration-500 absolute top-20 ${
                                progress >= 0.55 ? 'opacity-100' : 'opacity-0'
                            }`}
                        >
                            As you progress, your impact grows, nourishing a vibrant digital world that reflects your commitment.
                        </p>

                        <div className={`mt-40 space-y-6 absolute top-20 ${progress >= 0.65 ? 'opacity-100' : 'opacity-0'}`}>
                           <StatCard icon={Droplets} title="Water Saved" value="12,000 Liters" progress={progress} threshold={0.7} />
                           <StatCard icon={Sun} title="Energy Conserved" value="850 kWh" progress={progress} threshold={0.75} />
                           <StatCard icon={Wind} title="CO2 Reduced" value="1.2 Tons" progress={progress} threshold={0.8} />
                        </div>
                    </div>

                    <div className="relative h-[60vh]">
                        <GrowingTree progress={progress} />
                    </div>
                </div>
            </div>
        </section>
    );
}
