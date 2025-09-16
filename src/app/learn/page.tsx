"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Video, Puzzle, Gamepad2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from 'react';

const learningContent = {
  videos: [
    { title: "Plastic-Free Living", image: "learn-vid1", description: "Tips and tricks for reducing plastic in your daily life." },
    { title: "Save Water at Home", image: "learn-vid2", description: "Discover easy ways to conserve water in your household." },
    { title: "India's Green Warriors", image: "learn-vid3", description: "Inspiring stories from environmental heroes across India." },
  ],
  quizzes: [
    { title: "Ocean Life Quiz", image: "quiz1", description: "Test your knowledge about the amazing creatures of the deep." },
    { title: "Renewable Energy", image: "quiz2", description: "How much do you know about solar, wind, and other green energies?" },
    { title: "Waste Sorting Challenge", image: "quiz3", description: "Learn to sort waste like a pro with this fun quiz." },
  ],
  games: [
    { title: "Recycling Sort", image: "game1", description: "Quickly sort items into the correct bins in this fast-paced game." },
    { title: "Forest Builder", image: "game2", description: "Answer trivia to plant trees and grow your own virtual forest." },
    { title: "Eco-Adventure", image: "game3", description: "Explore different ecosystems and solve environmental puzzles." },
  ],
};

const LearningCard = ({ title, image, description, buttonText }: { title: string, image: string, description: string, buttonText: string }) => (
  <Dialog>
    <Card className="flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <Image src={`https://picsum.photos/seed/${image}/400/225`} alt={title} width={400} height={225} className="rounded-t-lg transition-transform duration-300 group-hover:scale-105" />
      </CardHeader>
      <CardContent className="flex-grow flex flex-col p-6">
        <CardTitle className="text-xl font-bold mb-2">{title}</CardTitle>
        <CardDescription className="flex-grow">{description}</CardDescription>
        <DialogTrigger asChild>
          <Button className="w-full mt-4 h-11 text-base font-semibold">{buttonText}</Button>
        </DialogTrigger>
      </CardContent>
    </Card>
    <DialogContent className="sm:max-w-[625px]">
      <DialogHeader>
        <DialogTitle className="text-2xl font-bold">{title}</DialogTitle>
        <DialogDescription>
          This is where the content for "{title}" would be loaded. For now, it's just a placeholder.
        </DialogDescription>
      </DialogHeader>
      <div className="py-8 text-center bg-muted rounded-lg">
        <p>Interactive content coming soon!</p>
      </div>
    </DialogContent>
  </Dialog>
);

export default function LearnPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold font-headline text-gray-900">Learning Sanctuary</h1>
            <p className="text-muted-foreground mt-2 text-lg">Expand your knowledge about our planet.</p>
        </div>

        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-14 rounded-xl shadow-inner">
            <TabsTrigger value="videos" className="h-full text-lg gap-2"><Video className="h-5 w-5"/>Videos</TabsTrigger>
            <TabsTrigger value="quizzes" className="h-full text-lg gap-2"><Puzzle className="h-5 w-5"/>Quizzes</TabsTrigger>
            <TabsTrigger value="games" className="h-full text-lg gap-2"><Gamepad2 className="h-5 w-5"/>Games</TabsTrigger>
          </TabsList>
          <TabsContent value="videos" className="mt-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {learningContent.videos.map((item) => (
                <LearningCard key={item.title} {...item} buttonText="Watch Now" />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="quizzes" className="mt-8">
             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {learningContent.quizzes.map((item) => (
                <LearningCard key={item.title} {...item} buttonText="Start Quiz" />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="games" className="mt-8">
             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {learningContent.games.map((item) => (
                <LearningCard key={item.title} {...item} buttonText="Play Game" />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}
