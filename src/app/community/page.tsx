import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Users } from 'lucide-react';
import LiveStats from '@/components/community/live-stats';

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold font-headline text-gray-900">Community Forest</h1>
            <p className="text-muted-foreground mt-2 text-lg">Every completed mission helps our forest grow!</p>
        </div>

        <LiveStats />

        <Card className="my-12 shadow-lg">
            <CardHeader>
                <CardTitle className="text-center text-2xl font-bold flex items-center justify-center gap-3">
                  <Users className="h-6 w-6 text-primary"/>
                  Total Trees Planted by the Community
                </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <div className="text-7xl font-extrabold text-primary flex items-center justify-center">
                    <Leaf className="h-20 w-20 mr-4 animate-pulse" />
                    <span>1,482</span>
                </div>
                <p className="mt-2 text-muted-foreground font-semibold">See what our community has grown today!</p>
            </CardContent>
        </Card>
        
        <div className="relative w-full h-[600px] bg-white rounded-xl p-4 overflow-hidden shadow-inner border">
            <p className="text-center text-muted-foreground">[Interactive cartoon forest visualization will be here]</p>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Leaf className="h-32 w-32 text-primary/30" />
            </div>
             <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2">
                <Leaf className="h-20 w-20 text-primary/20" />
            </div>
             <div className="absolute bottom-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2">
                <Leaf className="h-24 w-24 text-primary/40" />
            </div>
            <div className="absolute top-1/3 right-1/4">
                <Leaf className="h-16 w-16 text-primary/20" />
            </div>
            <div className="absolute bottom-1/3 left-1/3">
                <Leaf className="h-28 w-28 text-primary/30" />
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
