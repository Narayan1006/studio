"use client";

import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';
import { Video, Puzzle, Gamepad2, Trophy } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const learningContentGrade6Below = {
  videos: [
    { title: "Fun Facts About Recycling", image: "learn-vid-g6-1", description: "Learn why recycling is super important in this fun animation!" },
    { title: "Water Cycle Adventure", image: "learn-vid-g6-2", description: "Follow a drop of water on its amazing journey." },
  ],
  quizzes: [
    { title: "Animal Habitat Quiz", image: "quiz-g6-1", description: "Guess where these animals live!" },
  ],
  games: [
    { title: "Recycling Sort Challenge", image: "game-g6-1", description: "Drag and drop the trash into the right bins." },
  ],
};

const learningContentAboveGrade6 = {
  videos: [
    { title: "The Science of Climate Change", image: "learn-vid-ag6-1", description: "Understand the science behind our changing climate." },
    { title: "Renewable Energy Explained", image: "learn-vid-ag6-2", description: "Explore solar, wind, and other green energies." },
  ],
  quizzes: [
    { title: "Carbon Footprint Quiz", image: "quiz-ag6-1", description: "How much do you know about your environmental impact?" },
  ],
  challenges: [
     { title: "No Single-Use Plastic Week", image: "challenge-ag6-1", description: "Try to go a whole week without using any single-use plastics." },
  ]
};

const learningContentAdult = {
  videos: [
    { title: "Sustainable Living for a Busy Life", image: "learn-vid-ad-1", description: "Practical tips for a greener lifestyle." },
    { title: "The Economics of Green Energy", image: "learn-vid-ad-2", description: "The financial and environmental benefits of renewables." },
  ],
  challenges: [
    { title: "Start a Community Garden", image: "challenge-ad-1", description: "Organize and start a gardening project in your local area." },
    { title: "Energy Audit Your Home", image: "challenge-ad-2", description: "Find and fix energy leaks in your home to save power and money." },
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
         <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold font-headline text-gray-900">Learning Sanctuary</h1>
            <p className="text-muted-foreground mt-2 text-lg">Expand your knowledge, tailored to your learning level.</p>
        </div>

        {/* Section for Grade 6 and Below */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">For Students (Grade 6 and Below)</h2>
          <Tabs defaultValue="videos" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-14 rounded-xl shadow-inner">
              <TabsTrigger value="videos" className="h-full text-lg gap-2"><Video className="h-5 w-5"/>Videos</TabsTrigger>
              <TabsTrigger value="quizzes" className="h-full text-lg gap-2"><Puzzle className="h-5 w-5"/>Quizzes</TabsTrigger>
              <TabsTrigger value="games" className="h-full text-lg gap-2"><Gamepad2 className="h-5 w-5"/>Games</TabsTrigger>
            </TabsList>
            <TabsContent value="videos" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentGrade6Below.videos.map((item) => <LearningCard key={item.title} {...item} buttonText="Watch Now" />)}
              </div>
            </TabsContent>
            <TabsContent value="quizzes" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentGrade6Below.quizzes.map((item) => <LearningCard key={item.title} {...item} buttonText="Start Quiz" />)}
              </div>
            </TabsContent>
            <TabsContent value="games" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentGrade6Below.games.map((item) => <LearningCard key={item.title} {...item} buttonText="Play Game" />)}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Section for Above Grade 6 */}
        <section className="mb-20">
           <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">For Students (Above Grade 6)</h2>
           <Tabs defaultValue="videos" className="w-full">
            <TabsList className="grid w-full grid-cols-3 h-14 rounded-xl shadow-inner">
              <TabsTrigger value="videos" className="h-full text-lg gap-2"><Video className="h-5 w-5"/>Videos</TabsTrigger>
              <TabsTrigger value="quizzes" className="h-full text-lg gap-2"><Puzzle className="h-5 w-5"/>Quizzes</TabsTrigger>
              <TabsTrigger value="challenges" className="h-full text-lg gap-2"><Trophy className="h-5 w-5"/>Challenges</TabsTrigger>
            </TabsList>
            <TabsContent value="videos" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentAboveGrade6.videos.map((item) => <LearningCard key={item.title} {...item} buttonText="Watch Now" />)}
              </div>
            </TabsContent>
            <TabsContent value="quizzes" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentAboveGrade6.quizzes.map((item) => <LearningCard key={item.title} {...item} buttonText="Start Quiz" />)}
              </div>
            </TabsContent>
            <TabsContent value="challenges" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentAboveGrade6.challenges.map((item) => <LearningCard key={item.title} {...item} buttonText="Take Challenge" />)}
              </div>
            </TabsContent>
          </Tabs>
        </section>

        {/* Section for College & Adults */}
        <section>
           <h2 className="text-3xl font-bold font-headline mb-8 border-l-4 border-primary pl-4">For College Students & Adults</h2>
           <Tabs defaultValue="videos" className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-14 rounded-xl shadow-inner">
              <TabsTrigger value="videos" className="h-full text-lg gap-2"><Video className="h-5 w-5"/>Videos</TabsTrigger>
              <TabsTrigger value="challenges" className="h-full text-lg gap-2"><Trophy className="h-5 w-5"/>Challenges</TabsTrigger>
            </TabsList>
            <TabsContent value="videos" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentAdult.videos.map((item) => <LearningCard key={item.title} {...item} buttonText="Watch Now" />)}
              </div>
            </TabsContent>
            <TabsContent value="challenges" className="mt-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {learningContentAdult.challenges.map((item) => <LearningCard key={item.title} {...item} buttonText="Take Challenge" />)}
              </div>
            </TabsContent>
          </Tabs>
        </section>
      </main>
      <Footer />
    </div>
  );
}
