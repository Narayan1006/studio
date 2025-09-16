"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Zap, Leaf, Droplets, Award } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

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
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold font-headline text-gray-900">Challenge Hub</h1>
            <p className="text-muted-foreground mt-2 text-lg">Find your next mission and start making a difference.</p>
        </div>
        <div className="flex justify-center mb-12">
            <div className="relative w-full max-w-xl">
                <Input placeholder="Search challenges..." className="pl-12 h-14 text-lg rounded-full shadow-inner" />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            </div>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {challenges.map((challenge) => (
            <Card key={challenge.title} className="flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <div className="flex justify-between items-start">
                    <div className="p-3 bg-secondary rounded-full">
                      <challenge.icon className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent">{challenge.points}</div>
                      <div className="text-xs font-semibold text-amber-600 -mt-1">PTS</div>
                    </div>
                </div>
                <CardTitle className="pt-4 text-2xl font-bold">{challenge.title}</CardTitle>
                <CardDescription className="flex items-center gap-2 pt-1">
                  <Award className="h-4 w-4 text-primary/80"/> 
                  <span>{challenge.difficulty} Difficulty</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-end mt-4">
                 <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button className="w-full h-12 text-lg font-semibold transition-transform duration-200 group-hover:scale-105">Join Challenge</Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Join the "{challenge.title}" Challenge?</AlertDialogTitle>
                      <AlertDialogDescription>
                        You're about to accept this challenge. Are you ready to make an impact and earn {challenge.points} points?
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction>Let's do it!</AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
