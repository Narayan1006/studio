import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Settings, Award } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-24 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto">
            <CardHeader className="text-center">
                <Avatar className="w-32 h-32 mx-auto mb-4 border-4 border-primary">
                    <AvatarImage src="https://picsum.photos/seed/avatar/200" alt="User avatar" />
                    <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <CardTitle className="text-3xl font-headline">Eco Warrior</CardTitle>
                <CardDescription>Joined January 2024</CardDescription>
                <Button variant="outline" size="icon" className="absolute top-4 right-4">
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Settings</span>
                </Button>
            </CardHeader>
            <CardContent className="mt-8 grid gap-8 md:grid-cols-2">
                <Card>
                    <CardHeader>
                        <CardTitle>My Stats</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex justify-between"><span>Eco-Points:</span> <span className="font-bold">1,250</span></div>
                        <div className="flex justify-between"><span>Missions Completed:</span> <span className="font-bold">34</span></div>
                        <div className="flex justify-between"><span>Trees Planted:</span> <span className="font-bold">5</span></div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>My Badges</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 p-2 bg-secondary/20 rounded-md">
                            <Award className="h-6 w-6 text-primary"/>
                            <span>Recycle Ranger</span>
                        </div>
                         <div className="flex items-center gap-2 p-2 bg-secondary/20 rounded-md">
                            <Award className="h-6 w-6 text-primary"/>
                            <span>Tree Planter</span>
                        </div>
                         <div className="flex items-center gap-2 p-2 bg-secondary/20 rounded-md">
                            <Award className="h-6 w-6 text-primary"/>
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
