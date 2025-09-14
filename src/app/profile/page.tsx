import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Settings, Award, BarChart, CheckCircle } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto shadow-xl">
            <CardHeader className="text-center p-8">
                <Avatar className="w-40 h-40 mx-auto mb-6 border-8 border-primary/80 shadow-lg">
                    <AvatarImage src="https://picsum.photos/seed/avatar/200" alt="User avatar" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <CardTitle className="text-4xl font-bold font-headline text-gray-900">Eco Warrior</CardTitle>
                <CardDescription className="text-lg text-muted-foreground mt-2">Joined January 2024</CardDescription>
                <Button variant="ghost" size="icon" className="absolute top-6 right-6 text-muted-foreground hover:bg-secondary hover:text-primary">
                    <Settings className="h-6 w-6" />
                    <span className="sr-only">Settings</span>
                </Button>
            </CardHeader>
            <CardContent className="p-8 mt-0 grid gap-8 md:grid-cols-2">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-2xl font-bold">My Stats</CardTitle>
                        <BarChart className="h-6 w-6 text-primary"/>
                    </CardHeader>
                    <CardContent className="space-y-4 text-lg">
                        <div className="flex justify-between"><span>Eco-Points:</span> <span className="font-bold text-gray-800">1,250</span></div>
                        <div className="flex justify-between"><span>Missions Completed:</span> <span className="font-bold text-gray-800">34</span></div>
                        <div className="flex justify-between"><span>Trees Planted:</span> <span className="font-bold text-gray-800">5</span></div>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-2xl font-bold">My Badges</CardTitle>
                        <Award className="h-6 w-6 text-accent"/>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg font-semibold text-primary">
                            <CheckCircle className="h-6 w-6"/>
                            <span>Recycle Ranger</span>
                        </div>
                         <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg font-semibold text-primary">
                            <CheckCircle className="h-6 w-6"/>
                            <span>Tree Planter</span>
                        </div>
                         <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg font-semibold text-primary">
                            <CheckCircle className="h-6 w-6"/>
                            <span>Water Saver</span>
                        </div>
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
