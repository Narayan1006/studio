import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Award, Leaf, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold font-headline mb-8">Your Impact Dashboard</h1>
        <div className="grid gap-8 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Eco-Points</CardTitle>
              <Leaf className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,250</div>
              <p className="text-xs text-muted-foreground">+50 from last week</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
              <Award className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">"Recycle Ranger" earned yesterday</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Missions Completed</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">34</div>
              <p className="text-xs text-muted-foreground">+3 this month</p>
            </CardContent>
          </Card>
        </div>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
            <Card>
                <CardHeader>
                    <CardTitle>Your Environmental Impact</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-base font-medium text-primary">CO₂ Saved</span>
                            <span className="text-sm font-medium">50 kg / 100 kg</span>
                        </div>
                        <Progress value={50} />
                         <p className="text-xs text-muted-foreground mt-1">Equivalent to planting 2 trees!</p>
                    </div>
                     <div>
                        <div className="flex justify-between mb-1">
                            <span className="text-base font-medium text-primary">Water Conserved</span>
                            <span className="text-sm font-medium">1,200 L / 2,000 L</span>
                        </div>
                        <Progress value={60} />
                         <p className="text-xs text-muted-foreground mt-1">Keep up the great work!</p>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Recent Badges</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-4">
                    <Badge variant="default" className="text-lg py-2 px-4">Recycle Ranger</Badge>
                    <Badge variant="secondary" className="text-lg py-2 px-4">Tree Planter</Badge>
                    <Badge variant="secondary" className="text-lg py-2 px-4">Water Saver</Badge>
                    <Badge variant="secondary" className="text-lg py-2 px-4">Energy Star</Badge>
                </CardContent>
            </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
