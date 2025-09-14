import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Gem } from 'lucide-react';

const rewards = [
  { name: "Eco Warrior Sticker", cost: 100, image: "sticker-1" },
  { name: "Reusable Water Bottle", cost: 1500, image: "bottle-1" },
  { name: "Tree Planter Badge", cost: 250, image: "badge-1" },
  { name: "Canvas Tote Bag", cost: 1200, image: "bag-1" },
];

export default function MarketplacePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
            <div className="text-center sm:text-left">
                <h1 className="text-4xl font-bold font-headline">Action Marketplace</h1>
                <p className="text-muted-foreground mt-2">Redeem your points for awesome rewards.</p>
            </div>
            <Card>
                <CardContent className="pt-6 flex items-center gap-4">
                    <Gem className="h-8 w-8 text-primary"/>
                    <div>
                        <div className="text-sm text-muted-foreground">Your Balance</div>
                        <div className="text-2xl font-bold">1,250 PTS</div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {rewards.map((reward) => (
            <Card key={reward.name} className="flex flex-col">
                <CardHeader>
                    <Image src={`https://picsum.photos/seed/${reward.image}/400/300`} alt={reward.name} width={400} height={300} className="rounded-t-lg"/>
                    <CardTitle className="pt-4">{reward.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col justify-end">
                    <div className="text-lg font-bold text-primary mb-4">{reward.cost} Points</div>
                    <Button className="w-full">Redeem</Button>
                </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
