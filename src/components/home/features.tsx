'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Gamepad2, GraduationCap, Leaf, ShoppingBag, Users } from 'lucide-react';

const features = [
  { icon: Leaf, title: 'Eco-Challenges', description: 'Participate in fun and impactful challenges to earn points and make a difference.' },
  { icon: GraduationCap, title: 'Learning Hub', description: 'Access a rich library of educational content, including articles, videos, and quizzes.' },
  { icon: Users, title: 'Community Forest', description: 'Collaborate with others and watch your collective impact grow in a virtual forest.' },
  { icon: Award, title: 'Badges & Rewards', description: 'Earn badges for your achievements and redeem points for exciting rewards.' },
  { icon: Gamepad2, title: 'Gamified Experience', description: 'Enjoy a game-like journey with leaderboards, points, and interactive elements.' },
  { icon: ShoppingBag, title: 'Action Marketplace', description: 'Use your earned points to get real-world and digital eco-friendly products.' },
];

export default function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 text-center">
        <h3 className="text-lg font-semibold text-primary uppercase">Our Features</h3>
        <h2 className="text-3xl lg:text-4xl font-extrabold font-headline text-gray-900 mt-2">
          What We Do
        </h2>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <Card key={feature.title} className="text-center hover:shadow-xl hover:-translate-y-1 transition-transform duration-300">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 text-primary flex items-center justify-center rounded-full mx-auto">
                    <feature.icon className="h-8 w-8" />
                </div>
              </CardHeader>
              <CardContent>
                <CardTitle className="text-xl font-bold">{feature.title}</CardTitle>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
