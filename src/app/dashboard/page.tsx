import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Award, Leaf, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <h1 className="text-5xl font-extrabold font-headline mb-10 text-gray-900">Your Impact Dashboard</h1>
        <div className="grid gap-8 md:grid-cols-3">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium">Eco-Points</CardTitle>
              <Leaf className="h-5 w-5 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">1,250</div>
              <p className="text-sm text-muted-foreground">+50 from last week</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium">Badges Earned</CardTitle>
              <Award className="h-5 w-5 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">12</div>
              <p className="text-sm text-muted-foreground">"Recycle Ranger" earned yesterday</p>
            </CardContent>
          </Card>
           <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-medium">Missions Completed</CardTitle>
              <TrendingUp className="h-5 w-5 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">34</div>
              <p className="text-sm text-muted-foreground">+3 this month</p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Your Environmental Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-lg font-medium text-primary">CO₂ Saved</span>
                            <span className="text-base font-medium text-gray-700">50 kg / 100 kg</span>
                        </div>
                        <Progress value={50} />
                         <p className="text-sm text-muted-foreground mt-2">Equivalent to planting 2 trees!</p>
                    </div>
                     <div>
                        <div className="flex justify-between mb-2">
                            <span className="text-lg font-medium text-primary">Water Conserved</span>
                            <span className="text-base font-medium text-gray-700">1,200 L / 2,000 L</span>
                        </div>
                        <Progress value={60} />
                         <p className="text-sm text-muted-foreground mt-2">Keep up the great work!</p>
                    </div>
                </CardContent>
            </Card>
            <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                    <CardTitle className="text-2xl font-bold">Recent Badges</CardTitle>
                    <CardDescription>Click a badge to see details!</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    <Badge variant="default" className="text-lg py-2 px-4 cursor-pointer hover:scale-105 transition-transform">Recycle Ranger</Badge>
                    <Badge variant="secondary" className="text-lg py-2 px-4 cursor-pointer hover:scale-105 transition-transform">Tree Planter</Badge>
                    <Badge variant="outline" className="text-lg py-2 px-4 cursor-pointer hover:scale-105 transition-transform">Water Saver</Badge>
                    <Badge variant="outline" className="text-lg py-2 px-4 cursor-pointer hover:scale-105 transition-transform">Energy Star</Badge>
                </CardContent>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
