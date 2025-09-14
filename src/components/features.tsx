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

const NeomorphicCard = ({ icon: Icon, title, description, image }: (typeof featuresData)[0]) => {
  return (
    <Card className="group relative overflow-hidden border-none bg-transparent transition-all duration-300 ease-in-out hover:!shadow-none"
      style={{
        boxShadow: `8px 8px 16px hsla(var(--background), 0.7), -8px -8px 16px hsla(var(--background), 1.3)`,
        backgroundColor: `hsl(var(--background))`
      }}>
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-primary/20 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative transform-gpu transition-transform duration-300 group-hover:-translate-y-2">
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
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-background shadow-[inset_4px_4px_8px_hsla(var(--background),0.7),inset_-4px_-4px_8px_hsla(var(--background),1.3)]">
            <Icon className="h-6 w-6 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">{title}</CardTitle>
          <CardDescription className="mt-2 text-base">{description}</CardDescription>
        </CardHeader>
      </div>
    </Card>
  );
};


export default function Features() {
  return (
    <section id="features" className="w-full py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm text-secondary-foreground">Key Features</div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">A New Way to Interact with Nature</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              EcoImmerse isn't just an app; it's an experience. We've blended technology and nature to create a platform that's both fun and impactful.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:max-w-none lg:grid-cols-3 pt-12">
          {featuresData.map((feature, index) => (
            <NeomorphicCard key={index} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
}
