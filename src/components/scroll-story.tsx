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
                <circle cx="50" cy="140" r="15" fill="hsl(var(--primary) / 0.8)" style={{ opacity: progress > 0.85 ? 1 : 0, transition: 'opacity 0.5s', transitionDelay: '0.6s' }}/>
                <circle cx="-50" cy="170" r="20" fill="hsl(var(--primary) / 0.8)" style={{ opacity: progress > 0.9 ? 1 : 0, transition: 'opacity 0.5s', transitionDelay: '0.8s' }}/>
                 <circle cx="0" cy="180" r="25" fill="hsl(var(--primary) / 0.8)" style={{ opacity: progress > 0.95 ? 1 : 0, transition: 'opacity 0.5s', transitionDelay: '1s' }}/>
            </g>
        </svg>
    )
}

const StatCard = ({ icon: Icon, title, value, progress, threshold }: any) => {
    const isVisible = progress > threshold;
    return (
        <div className={`flex items-center gap-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-secondary shadow-md">
                <Icon className="h-8 w-8 text-primary" />
            </div>
            <div>
                <p className="text-base font-medium text-muted-foreground">{title}</p>
                <p className="text-3xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    )
}

export default function ScrollStory() {
    const storyRef = useRef<HTMLDivElement>(null);
    const progress = useScrollProgress(storyRef);

    const bgColor = `hsl(100, ${10 + 70 * progress}%, ${98 - 10 * progress}%)`;

    return (
        <section id="story" ref={storyRef} className="relative h-[300vh] w-full">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                <div 
                    className="absolute inset-0 transition-colors duration-500"
                    style={{ backgroundColor: bgColor }}
                ></div>

                <div className="container mx-auto grid h-full grid-cols-1 items-center gap-8 px-4 md:grid-cols-2 md:px-6">
                    <div className="relative z-10">
                         <div className="absolute top-0 left-0 w-full h-full">
                            <div
                                className={`transition-opacity duration-700 ${
                                    progress < 0.5 ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <h2
                                    className='font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl'
                                >
                                    From a single seed...
                                </h2>
                                <p
                                    className='mt-4 text-muted-foreground md:text-xl/relaxed'
                                >
                                    Every great forest starts with one. Your journey on EcoAspire is the same. Each action, no matter how small, plants a seed for a greener future.
                                </p>
                            </div>
                            <div
                                className={`absolute top-0 transition-opacity duration-700 ${
                                    progress >= 0.5 ? 'opacity-100' : 'opacity-0'
                                }`}
                            >
                                <h2
                                    className='font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl'
                                >
                                    ...to a thriving ecosystem.
                                </h2>
                                <p
                                    className='mt-4 text-muted-foreground md:text-xl/relaxed'
                                >
                                    As you progress, your impact grows, nourishing a vibrant digital world that reflects your commitment.
                                </p>
                                <div className={`mt-12 space-y-8 ${progress >= 0.65 ? 'opacity-100' : 'opacity-0'}`}>
                                   <StatCard icon={Droplets} title="Water Saved" value="12,000 Liters" progress={progress} threshold={0.7} />
                                   <StatCard icon={Sun} title="Energy Conserved" value="850 kWh" progress={progress} threshold={0.75} />
                                   <StatCard icon={Wind} title="CO2 Reduced" value="1.2 Tons" progress={progress} threshold={0.8} />
                                </div>
                            </div>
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
