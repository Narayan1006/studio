"use client";

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Cloud, Trees, Anchor } from 'lucide-react';
import { useInView } from 'react-intersection-observer';

const initialStats = {
  co2: 4500000,
  forest: 80000,
  plastic: 15000,
};

const increments = {
  co2: 750,
  forest: 2,
  plastic: 3,
};

const StatCard = ({ icon: Icon, title, value, unit }: { icon: React.ElementType, title: string, value: number, unit: string }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const startValue = Math.max(0, value - 100);
    setDisplayValue(startValue);
    
    let current = startValue;
    const interval = setInterval(() => {
      current += Math.ceil((value - current) * 0.1); // Ease-out effect
      if (current >= value) {
        current = value;
        clearInterval(interval);
      }
      setDisplayValue(current);
    }, 50);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <Card className="text-center bg-background/50 backdrop-blur-sm border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 transform hover:-translate-y-1">
      <CardHeader className="items-center pb-2">
        <div className="p-4 bg-primary/10 rounded-full mb-2">
          <Icon className="h-10 w-10 text-primary" />
        </div>
        <CardTitle className="text-xl font-semibold text-muted-foreground">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-4xl lg:text-5xl font-extrabold text-primary">
          {Math.round(displayValue).toLocaleString()}
        </p>
        <p className="text-sm font-semibold text-muted-foreground mt-1">{unit}</p>
      </CardContent>
    </Card>
  );
};


export default function LiveStats() {
  const [stats, setStats] = useState(initialStats);
  const { ref, inView } = useInView({
    triggerOnce: true, // Only trigger once
    threshold: 0.1,
  });

  useEffect(() => {
    if (!inView) return;

    const timer = setInterval(() => {
      setStats(prevStats => ({
        co2: prevStats.co2 + increments.co2,
        forest: prevStats.forest + increments.forest,
        plastic: prevStats.plastic + increments.plastic,
      }));
    }, 2000); // Update every 2 seconds

    return () => clearInterval(timer);
  }, [inView]);

  return (
    <section ref={ref} className="w-full">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-headline text-gray-900 border-l-4 border-primary pl-4 inline-block">Our Planet, In Real-Time</h2>
        <p className="text-muted-foreground mt-2 text-md">Global environmental changes since you've visited this page.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={Cloud} title="CO₂ Emissions" value={stats.co2} unit="Tonnes" />
        <StatCard icon={Trees} title="Forest Lost" value={stats.forest} unit="Hectares" />
        <StatCard icon={Anchor} title="Ocean Plastic" value={stats.plastic} unit="Tonnes" />
      </div>
    </section>
  );
}
