import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import Image from 'next/image';

export default function LearnPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-24 sm:px-6 lg:px-8">
         <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">Learning Sanctuary</h1>
            <p className="text-muted-foreground mt-2">Expand your knowledge about our planet.</p>
        </div>

        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="videos">Videos</TabsTrigger>
            <TabsTrigger value="quizzes">Quizzes</TabsTrigger>
            <TabsTrigger value="games">Games</TabsTrigger>
          </TabsList>
          <TabsContent value="videos" className="mt-8">
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Image src={`https://picsum.photos/seed/learn${i}/400/225`} alt="Video thumbnail" width={400} height={225} className="rounded-t-lg" />
                    <CardTitle className="pt-4">The Importance of Bees</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Watch Now</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="quizzes" className="mt-8">
             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Image src={`https://picsum.photos/seed/quiz${i}/400/225`} alt="Quiz thumbnail" width={400} height={225} className="rounded-t-lg" />
                    <CardTitle className="pt-4">Ocean Life Quiz</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Start Quiz</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="games" className="mt-8">
             <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <Card key={i}>
                  <CardHeader>
                    <Image src={`https://picsum.photos/seed/game${i}/400/225`} alt="Game thumbnail" width={400} height={225} className="rounded-t-lg" />
                    <CardTitle className="pt-4">Recycling Sort</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button className="w-full">Play Game</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}
