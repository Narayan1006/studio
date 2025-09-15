'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { Users, Leaf, Calendar } from 'lucide-react';

const stats = [
    { icon: Users, value: "1000+", label: "Happy Users" },
    { icon: Leaf, value: "500+", label: "Missions Completed" },
    { icon: Calendar, value: "2+", label: "Years of Experience" },
]

export default function About() {
  const aboutImage = PlaceHolderImages.find(img => img.id === 'about-us');

  return (
    <section id="about" className="py-20 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center">
             {aboutImage && (
                <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={500}
                    height={500}
                    className="rounded-2xl object-cover shadow-lg"
                    data-ai-hint={aboutImage.imageHint}
                />
            )}
          </div>
          <div>
            <h3 className="text-lg font-semibold text-primary uppercase">About Us</h3>
            <h2 className="text-3xl lg:text-4xl font-extrabold font-headline text-gray-900 mt-2">
                Welcome to EcoImmerse
            </h2>
            <p className="mt-4 text-muted-foreground">
                We are a passionate team dedicated to creating a positive impact on the environment. Our platform empowers individuals and communities to take meaningful actions for a sustainable future.
            </p>
             <div className="mt-8 grid grid-cols-3 gap-4">
                {stats.map(stat => (
                    <div key={stat.label} className="text-center bg-background p-4 rounded-lg shadow-sm">
                        <stat.icon className="h-8 w-8 text-primary mx-auto mb-2" />
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                ))}
            </div>
            <Button asChild size="lg" className="mt-8">
              <Link href="/community">Read More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
