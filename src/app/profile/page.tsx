"use client";

import { useState, useEffect } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Settings, Award, BarChart, CheckCircle, User as UserIcon, Shield, School, Trophy, Leaf, Target } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const defaultProfile = {
    name: "Eco Warrior",
    avatar: "https://picsum.photos/seed/avatar/200",
    joinDate: "Joined January 2024",
    category: "Individual",
    stats: {
        points: 5230,
        challengesCompleted: 34,
        rank: 1,
    },
    badges: ["Recycle Ranger", "Tree Planter", "Water Saver", "Energy Star"],
};

const categoryInfo: { [key: string]: { icon: React.ElementType, color: string, name: string, stats: any, badges: string[], avatar: string } } = {
    "Individual": { 
        icon: UserIcon, 
        color: "bg-blue-500 hover:bg-blue-600", 
        name: "Eco Warrior", 
        stats: { points: 5230, challengesCompleted: 34, rank: 1 }, 
        badges: ["Recycle Ranger", "Tree Planter", "Water Saver", "Energy Star"],
        avatar: "https://picsum.photos/seed/avatar-individual/200"
    },
    "Team": { 
        icon: Shield, 
        color: "bg-green-500 hover:bg-green-600", 
        name: "The Terraforming Titans", 
        stats: { points: 25400, challengesCompleted: 120, rank: 1 },
        badges: ["Community Champions", "Top Team"],
        avatar: "https://picsum.photos/seed/avatar-team/200"
    },
    "School or College": { 
        icon: School, 
        color: "bg-purple-500 hover:bg-purple-600", 
        name: "Greenwood High", 
        stats: { points: 150200, challengesCompleted: 500, rank: 1 },
        badges: ["Campus Leader", "Sustainability Stars"],
        avatar: "https://picsum.photos/seed/avatar-school/200"
    },
};

export default function ProfilePage() {
    const [userProfile, setUserProfile] = useState(defaultProfile);
    const [CategoryIcon, setCategoryIcon] = useState<React.ElementType>(() => UserIcon);
    const [categoryColor, setCategoryColor] = useState("bg-blue-500 hover:bg-blue-600");

    useEffect(() => {
        const storedProfileType = localStorage.getItem('userProfileType');
        if (storedProfileType && categoryInfo[storedProfileType]) {
            const profileData = categoryInfo[storedProfileType];
            setUserProfile(prev => ({
                ...prev,
                category: storedProfileType,
                name: profileData.name,
                stats: profileData.stats,
                badges: profileData.badges,
                avatar: profileData.avatar,
            }));
            setCategoryIcon(() => profileData.icon);
            setCategoryColor(profileData.color);
        }
    }, []);
    

  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <Card className="max-w-4xl mx-auto shadow-xl overflow-hidden">
            <CardHeader className="text-center p-8 bg-secondary/40 relative">
                <Avatar className="w-40 h-40 mx-auto mb-6 border-8 border-primary/80 shadow-lg">
                    <AvatarImage src={userProfile.avatar} alt="User avatar" />
                    <AvatarFallback>{userProfile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <CardTitle className="text-4xl font-bold font-headline text-gray-900">{userProfile.name}</CardTitle>
                <div className="flex justify-center items-center gap-4 mt-2">
                    <CardDescription className="text-lg text-muted-foreground">{userProfile.joinDate}</CardDescription>
                    <Badge className={`text-base gap-2 ${categoryColor} text-white`}>
                        <CategoryIcon className="h-4 w-4" />
                        {userProfile.category}
                    </Badge>
                </div>
                <Button variant="ghost" size="icon" className="absolute top-6 right-6 text-muted-foreground hover:bg-background hover:text-primary">
                    <Settings className="h-6 w-6" />
                    <span className="sr-only">Settings</span>
                </Button>
            </CardHeader>
            <CardContent className="p-8 mt-0 grid gap-8 md:grid-cols-2">
                <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold flex items-center gap-3">
                           <BarChart className="h-6 w-6 text-primary"/>
                           My Stats
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                            <Trophy className="h-10 w-10 text-accent"/>
                            <div>
                                <p className="text-sm text-muted-foreground">Leaderboard Rank</p>
                                <p className="text-2xl font-bold text-gray-800">#{userProfile.stats.rank}</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                            <Leaf className="h-10 w-10 text-primary"/>
                            <div>
                                <p className="text-sm text-muted-foreground">Eco-Points</p>
                                <p className="text-2xl font-bold text-gray-800">{userProfile.stats.points.toLocaleString()}</p>
                            </div>
                        </div>
                         <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg">
                            <Target className="h-10 w-10 text-destructive"/>
                            <div>
                                <p className="text-sm text-muted-foreground">Challenges Completed</p>
                                <p className="text-2xl font-bold text-gray-800">{userProfile.stats.challengesCompleted}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
                 <Card className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold flex items-center gap-3">
                            <Award className="h-6 w-6 text-accent"/>
                            My Badges
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-wrap gap-4">
                       {userProfile.badges.map(badge => (
                         <div key={badge} className="flex items-center gap-3 p-3 bg-secondary rounded-lg font-semibold text-primary shadow-sm hover:bg-primary/10 transition-colors cursor-pointer">
                            <CheckCircle className="h-6 w-6"/>
                            <span className="text-base">{badge}</span>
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
