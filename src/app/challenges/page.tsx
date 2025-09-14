import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Zap, Leaf, Droplets } from 'lucide-react';

const challenges = [
  { title: "Weekend Cleanup", points: 100, difficulty: "Medium", icon: Leaf },
  { title: "Plant a Tree", points: 150, difficulty: "Hard", icon: Leaf },
  { title: "Energy-Free Hour", points: 50, difficulty: "Easy", icon: Zap },
  { title: "Fix a Leak", points: 75, difficulty: "Easy", icon: Droplets },
  { title: "Community Garden", points: 200, difficulty: "Hard", icon: Leaf },
  { title: "No Single-Use Plastic Day", points: 120, difficulty: "Medium", icon: Leaf },
];

export default function ChallengesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">Challenge Hub</h1>
            <p className="text-muted-foreground mt-2">Find your next mission and start making a difference.</p>
        </div>
        <div className="flex justify-center mb-8">
            <div className="relative w-full max-w-lg">
                <Input placeholder="Search challenges..." className="pl-10 h-12 text-lg" />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((challenge) => (
            <Card key={challenge.title} className="flex flex-col">
              <CardHeader>
                <div className="flex justify-between items-center">
                    <challenge.icon className="h-8 w-8 text-primary" />
                    <span className="text-sm font-bold text-amber-500">{challenge.points} PTS</span>
                </div>
                <CardTitle className="pt-4">{challenge.title}</CardTitle>
                <CardDescription>Difficulty: {challenge.difficulty}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end">
                <Button className="w-full">Join Challenge</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
