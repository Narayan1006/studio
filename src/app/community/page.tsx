import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf } from 'lucide-react';

export default function CommunityPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold font-headline">Community Forest</h1>
            <p className="text-muted-foreground mt-2">Every completed mission helps our forest grow!</p>
        </div>

        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="text-center">Total Trees Planted by the Community</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
                <div className="text-6xl font-bold text-primary flex items-center justify-center">
                    <Leaf className="h-16 w-16 mr-4" />
                    <span>1,482</span>
                </div>
            </CardContent>
        </Card>
        
        <div className="relative w-full h-[500px] bg-secondary/20 rounded-lg p-4 overflow-hidden">
            <p className="text-center text-muted-foreground">[Interactive forest visualization will be here]</p>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Leaf className="h-32 w-32 text-primary/50" />
            </div>
             <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2">
                <Leaf className="h-20 w-20 text-primary/40" />
            </div>
             <div className="absolute bottom-1/4 right-1/4 -translate-x-1/2 -translate-y-1/2">
                <Leaf className="h-24 w-24 text-primary/60" />
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
