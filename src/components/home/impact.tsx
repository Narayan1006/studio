'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const impacts = [
    { id: 'impact-1', title: 'Cleanups' },
    { id: 'impact-2', title: 'Tree Planting' },
    { id: 'impact-3', title: 'Reduce Waste' },
    { id: 'impact-4', title: 'Gardening' },
]

export default function Impact() {
  const impactImages = PlaceHolderImages.filter(img => impacts.some(i => i.id === img.id));

  return (
    <section id="impact" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-lg font-semibold text-primary uppercase">Our Impact</h3>
        <h2 className="text-3xl lg:text-4xl font-extrabold font-headline text-gray-900 mt-2">
          Our Recent Missions
        </h2>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {impacts.map((impact, index) => {
            const image = impactImages.find(img => img.id === impact.id);
            return (
                <Card key={impact.id} className="overflow-hidden group">
                    <CardContent className="p-0 relative">
                        {image && (
                            <Image 
                                src={image.imageUrl}
                                alt={image.description}
                                width={600}
                                height={400}
                                className="object-cover w-full h-80 transition-transform duration-300 group-hover:scale-105"
                                data-ai-hint={image.imageHint}
                            />
                        )}
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <h3 className="text-white text-2xl font-bold">{impact.title}</h3>
                        </div>
                    </CardContent>
                </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
