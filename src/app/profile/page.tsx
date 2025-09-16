import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Settings, Award, BarChart, CheckCircle, User as UserIcon, Shield, School } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const userProfile = {
    name: "Eco Warrior",
    avatar: "https://picsum.photos/seed/avatar/200",
    joinDate: "Joined January 2024",
    category: "Individual",
    stats: {
        points: 5230,
        challengesCompleted: 34,
        rank: 1,
    },
    badges: ["Recycle Ranger", "Tree Planter", "Water Saver"],
};

const categoryInfo = {
    "Individual": { icon: UserIcon, color: "bg-blue-500 hover:bg-blue-600" },
    "Team": { icon: Shield, color: "bg-green-500 hover:bg-green-600" },
    "School": { icon: School, color: "bg-purple-500 hover:bg-purple-600" },
}

export default function ProfilePage() {
    const CategoryIcon = categoryInfo[userProfile.category as keyof typeof categoryInfo].icon;

  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto shadow-xl">
            <CardHeader className="text-center p-8 relative">
                <Avatar className="w-40 h-40 mx-auto mb-6 border-8 border-primary/80 shadow-lg">
                    <AvatarImage src={userProfile.avatar} alt="User avatar" />
                    <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-4xl font-bold font-headline text-gray-900">{userProfile.name}</CardTitle>
                <div className="flex justify-center items-center gap-4 mt-2">
                    <CardDescription className="text-lg text-muted-foreground">{userProfile.joinDate}</CardDescription>
                    <Badge className={`text-base gap-2 ${categoryInfo[userProfile.category as keyof typeof categoryInfo].color} text-white`}>
                        <CategoryIcon className="h-4 w-4" />
                        {userProfile.category}
                    </Badge>
                </div>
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
                        <div className="flex justify-between"><span>Leaderboard Rank:</span> <span className="font-bold text-gray-800">#{userProfile.stats.rank}</span></div>
                        <div className="flex justify-between"><span>Eco-Points:</span> <span className="font-bold text-gray-800">{userProfile.stats.points.toLocaleString()}</span></div>
                        <div className="flex justify-between"><span>Challenges Completed:</span> <span className="font-bold text-gray-800">{userProfile.stats.challengesCompleted}</span></div>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-2xl font-bold">My Badges</CardTitle>
                        <Award className="h-6 w-6 text-accent"/>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-4">
                       {userProfile.badges.map(badge => (
                         <div key={badge} className="flex items-center gap-2 p-3 bg-secondary rounded-lg font-semibold text-primary">
                            <CheckCircle className="h-6 w-6"/>
                            <span>{badge}</span>
                        </div>
                       ))}
                    </CardContent>
                </Card>
            </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
