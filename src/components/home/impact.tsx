'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import ImpactChart from './impact-chart';
import { AlertTriangle, Recycle, Wind } from 'lucide-react';

const stats = [
    {
        icon: Wind,
        value: "16 of 20",
        label: "Most Polluted Cities",
        description: "India is home to a staggering number of the world's most polluted cities."
    },
    {
        icon: AlertTriangle,
        value: "1.7M Deaths",
        label: "Annual Premature Deaths",
        description: "Air pollution is a leading cause of premature death and disease in India."
    },
    {
        icon: Recycle,
        value: "26,000 Tonnes",
        label: "Plastic Waste Daily",
        description: "A significant portion of this plastic waste remains uncollected and untreated."
    }
]

export default function Impact() {
  return (
    <section id="impact" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-lg font-semibold text-primary uppercase">The Challenge We Face</h3>
        <h2 className="text-3xl lg:text-4xl font-extrabold font-headline text-gray-900 mt-2">
          Understanding Our Environmental Footprint
        </h2>
        <p className="mt-4 max-w-3xl mx-auto text-muted-foreground">
            India's rapid growth presents significant environmental challenges. The data below highlights the urgent need for collective action. This is where your journey with EcoImmerse begins.
        </p>
        <div className="mt-12 grid md:grid-cols-3 gap-8 text-left">
            {stats.map(stat => (
                <Card key={stat.label} className="hover:shadow-lg transition-shadow duration-300 hover:-translate-y-1">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                           <stat.icon className="h-8 w-8 text-primary" />
                        </div>
                        <div>
                            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                            <p className="text-base font-semibold text-muted-foreground">{stat.label}</p>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-gray-600">{stat.description}</p>
                    </CardContent>
                </Card>
            ))}
        </div>
         <div className="mt-16">
             <h3 className="text-2xl font-bold font-headline text-gray-900 mb-6">Air Quality Index (AQI) Across Major Cities</h3>
            <Card className="shadow-lg">
                <CardContent className="pt-6">
                    <ImpactChart />
                </CardContent>
            </Card>
        </div>
      </div>
    </section>
  );
}
