
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trophy, Shield, School } from 'lucide-react';

const individualData = [
  { rank: 1, name: 'Eco Warrior', points: 5230, level: 25, avatar: 'https://picsum.photos/seed/user1/40' },
  { rank: 2, name: 'Green Ninja', points: 4890, level: 24, avatar: 'https://picsum.photos/seed/user2/40' },
  { rank: 3, name: 'Captain Planet', points: 4500, level: 22, avatar: 'https://picsum.photos/seed/user3/40' },
  { rank: 4, name: 'Recycle Ranger', points: 4200, level: 21, avatar: 'https://picsum.photos/seed/user4/40' },
  { rank: 5, name: 'Solar Saviour', points: 3950, level: 20, avatar: 'https://picsum.photos/seed/user5/40' },
];

const teamData = [
  { rank: 1, name: 'The Terraforming Titans', points: 25400, avatar: 'https://picsum.photos/seed/team1/40' },
  { rank: 2, name: 'The Green Giants', points: 23100, avatar: 'https://picsum.photos/seed/team2/40' },
  { rank: 3, name: 'Waste Warriors', points: 21800, avatar: 'https://picsum.photos/seed/team3/40' },
  { rank: 4, name: 'Plastic Patrol', points: 19500, avatar: 'https://picsum.photos/seed/team4/40' },
];

const schoolData = [
    { rank: 1, name: 'Greenwood High', points: 150200, avatar: 'https://picsum.photos/seed/school1/40' },
    { rank: 2, name: 'Oakridge International', points: 145800, avatar: 'https://picsum.photos/seed/school2/40' },
    { rank: 3, name: 'The Valley School', points: 130500, avatar: 'https://picsum.photos/seed/school3/40' },
]

export default function LeaderboardPage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h1 className="text-5xl font-extrabold font-headline text-gray-900">Leaderboard</h1>
            <p className="text-muted-foreground mt-2 text-lg">See who's leading the charge in making a difference.</p>
        </div>

        <Card className="shadow-lg">
            <CardContent className="p-6">
                <Tabs defaultValue="individual" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 h-14 rounded-xl shadow-inner">
                        <TabsTrigger value="individual" className="h-full text-lg gap-2"><Trophy className="h-5 w-5"/>Individual</TabsTrigger>
                        <TabsTrigger value="teams" className="h-full text-lg gap-2"><Shield className="h-5 w-5"/>Teams</TabsTrigger>
                        <TabsTrigger value="schools" className="h-full text-lg gap-2"><School className="h-5 w-5"/>Schools</TabsTrigger>
                    </TabsList>
                    <TabsContent value="individual" className="mt-8">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                                <TableHead className="text-right">Level</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {individualData.map((user) => (
                                <TableRow key={user.rank} className={user.rank <= 3 ? 'bg-primary/5 hover:bg-primary/10' : ''}>
                                    <TableCell className="font-bold text-2xl text-primary">{user.rank}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                            <AvatarImage src={user.avatar} />
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-semibold text-lg">{user.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-bold text-lg text-accent">{user.points}</TableCell>
                                    <TableCell className="text-right font-semibold text-lg">{user.level}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                    <TabsContent value="teams" className="mt-8">
                         <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {teamData.map((team) => (
                                <TableRow key={team.rank} className={team.rank <= 3 ? 'bg-primary/5 hover:bg-primary/10' : ''}>
                                    <TableCell className="font-bold text-2xl text-primary">{team.rank}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                            <AvatarImage src={team.avatar} />
                                            <AvatarFallback>{team.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-semibold text-lg">{team.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-bold text-lg text-accent">{team.points}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                    <TabsContent value="schools" className="mt-8">
                         <Table>
                            <TableHeader>
                                <TableRow>
                                <TableHead className="w-[80px]">Rank</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead className="text-right">Points</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {schoolData.map((school) => (
                                <TableRow key={school.rank} className={school.rank <= 3 ? 'bg-primary/5 hover:bg-primary/10' : ''}>
                                    <TableCell className="font-bold text-2xl text-primary">{school.rank}</TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-4">
                                            <Avatar>
                                            <AvatarImage src={school.avatar} />
                                            <AvatarFallback>{school.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                            <span className="font-semibold text-lg">{school.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right font-bold text-lg text-accent">{school.points}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>

      </main>
      <Footer />
    </div>
  );
}
