import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Gem, ShoppingBag } from 'lucide-react';

const rewards = [
  { name: "Eco Warrior Sticker Pack", cost: 100, image: "sticker-1", type: "Eco Swag" },
  { name: "Reusable Water Bottle", cost: 1500, image: "bottle-1", type: "Eco Swag" },
  { name: "Digital Tree Planter Badge", cost: 250, image: "badge-1", type: "Digital Badge" },
  { name: "Canvas Tote Bag", cost: 1200, image: "bag-1", type: "Eco Swag" },
  { name: "Eco-Champ Certificate", cost: 500, image: "cert-1", type: "Certificate" },
  { name: "Metal Straw Set", cost: 400, image: "straw-1", type: "Eco Swag" },
];

export default function MarketplacePage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
            <div className="text-center sm:text-left">
                <h1 className="text-5xl font-extrabold font-headline text-gray-900">Action Marketplace</h1>
                <p className="text-muted-foreground mt-2 text-lg">Redeem your points for awesome rewards.</p>
            </div>
            <Card className="shadow-lg">
                <CardContent className="pt-6 flex items-center gap-4">
                    <Gem className="h-10 w-10 text-primary animate-pulse"/>
                    <div>
                        <div className="text-base text-muted-foreground">Your Balance</div>
                        <div className="text-3xl font-bold">1,250 PTS</div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {rewards.map((reward) => (
            <Card key={reward.name} className="flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader className="p-0">
                    <Image src={`https://picsum.photos/seed/${reward.image}/400/300`} alt={reward.name} width={400} height={300} className="rounded-t-lg transition-transform duration-300 group-hover:scale-105"/>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col p-6">
                    <CardDescription>{reward.type}</CardDescription>
                    <CardTitle className="text-xl font-bold mt-1 mb-4 flex-grow">{reward.name}</CardTitle>
                    <div className="text-2xl font-bold text-primary mb-4 flex items-center gap-2">
                      <Gem className="h-5 w-5"/>{reward.cost} Points
                    </div>
                    <Button className="w-full h-12 text-lg font-semibold gap-2">
                      <ShoppingBag className="h-5 w-5"/>
                      Redeem
                    </Button>
                </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
