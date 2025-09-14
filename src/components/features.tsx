import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Leaf, Sparkles, TrendingUp } from 'lucide-react';

const featuresData = [
  {
    icon: Leaf,
    title: 'Track Your Growth',
    description: "Visualize your positive impact as you complete challenges and watch your virtual ecosystem flourish.",
    image: PlaceHolderImages.find(p => p.id === 'feature-1'),
  },
  {
    icon: TrendingUp,
    title: 'Live Eco-Stats',
    description: "See collective progress in real-time. Every action contributes to a global score, updated live.",
    image: PlaceHolderImages.find(p => p.id === 'feature-2'),
  },
  {
    icon: Sparkles,
    title: 'Gamified Challenges',
    description: "Engage in fun, interactive missions that make sustainable habits feel like an adventure.",
    image: PlaceHolderImages.find(p => p.id === 'feature-3'),
  },
];

const FeatureCard = ({ icon: Icon, title, description, image }: (typeof featuresData)[0]) => {
  return (
    <Card className="group relative overflow-hidden rounded-xl border-2 border-transparent transition-all duration-300 ease-in-out hover:border-primary hover:shadow-2xl hover:-translate-y-2">
      <div className="absolute inset-0 bg-gradient-to-br from-amber-100/20 to-green-100/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">
        {image && (
          <Image
            src={image.imageUrl}
            alt={image.description}
            width={600}
            height={400}
            data-ai-hint={image.imageHint}
            className="h-48 w-full object-cover"
          />
        )}
        <CardHeader>
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-secondary">
            <Icon className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl font-bold">{title}</CardTitle>
          <CardDescription className="mt-2 text-base text-muted-foreground">{description}</CardDescription>
        </CardHeader>
      </div>
    </Card>
  );
};


export default function Features() {
  return (
    <section id="features" className="w-full py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-3">
            <div className="inline-block rounded-lg bg-secondary px-4 py-2 text-sm font-semibold text-primary">Key Features</div>
            <h2 className="text-4xl font-extrabold tracking-tighter sm:text-5xl font-headline">A New Way to Interact with Nature</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              EcoAspire isn't just an app; it's an experience. We've blended technology and nature to create a platform that's both fun and impactful.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 pt-16">
          {featuresData.map((feature, index) => (
            <FeatureCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
