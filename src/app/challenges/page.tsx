
"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Zap, Leaf, Droplets, Award, BrainCircuit, Users, School } from 'lucide-react';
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

const challengesGrade6Below = [
  { title: "Energy-Free Hour", points: 50, icon: Zap, description: "Turn off all lights and electronics for one hour with your family." },
  { title: "Recycling Sorter", points: 40, icon: Leaf, description: "Help your family sort recyclables like paper, plastic, and glass." },
  { title: "Water Watcher", points: 60, icon: Droplets, description: "Make sure no faucets are dripping at home for a whole day." },
];

const challengesAboveGrade6 = [
  { title: "No Single-Use Plastic Day", points: 120, icon: Users, description: "Avoid using any single-use plastic items like bottles, bags, or straws for a full day." },
  { title: "Research a Renewable Energy", points: 100, icon: BrainCircuit, description: "Write a short report on how solar, wind, or hydro power works." },
  { title: "Organize a Book Swap", points: 150, icon: Users, description: "Set up a book exchange at school to promote reusing instead of buying new." },
];

const challengesAdult = [
  { title: "Weekend Park Cleanup", points: 250, icon: School, description: "Organize or join a cleanup event at a local park or beach." },
  { title: "Community Recycling Drive", points: 400, icon: Users, description: "Lead a drive to collect and recycle electronics, batteries, or other items." },
  { title: "Host a Sustainability Workshop", points: 1000, icon: School, description: "Teach others in your community about a topic like composting or reducing waste." },
];

const ChallengeCard = ({ challenge }: { challenge: { title: string, points: number, icon: React.ElementType, description: string } }) => (
    <Card className="flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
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
        <CardDescription className="flex-grow pt-1">
          {challenge.description}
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
);

export default function ChallengesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold font-headline text-gray-900">Challenge Hub</h1>
            <p className="text-muted-foreground mt-2 text-lg">Find your next mission and start making a difference.</p>
        </div>
        <div className="flex justify-center mb-16">
            <div className="relative w-full max-w-xl">
                <Input placeholder="Search challenges..." className="pl-12 h-14 text-lg rounded-full shadow-inner" />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-6 w-6 text-muted-foreground" />
            </div>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">For Students (Grade 6 and Below)</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {challengesGrade6Below.map((challenge) => (
                <ChallengeCard key={challenge.title} challenge={challenge} />
              ))}
          </div>
        </section>

         <section className="mb-20">
          <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">For Students (Above Grade 6)</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {challengesAboveGrade6.map((challenge) => (
                <ChallengeCard key={challenge.title} challenge={challenge} />
              ))}
          </div>
        </section>

        <section>
          <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">For College Students & Adults</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {challengesAdult.map((challenge) => (
                <ChallengeCard key={challenge.title} challenge={challenge} />
              ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
