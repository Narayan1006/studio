import Header from '@/components/header';
import Footer from '@/components/footer';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Upload, Image as ImageIcon, Video as VideoIcon, Send } from 'lucide-react';

const completedChallenges = [
    "Energy-Free Hour",
    "Recycling Sorter",
    "Water Watcher",
    "No Single-Use Plastic Day",
    "Research a Renewable Energy",
    "Organize a Book Swap",
    "Weekend Park Cleanup",
    "Community Recycling Drive",
    "Host a Sustainability Workshop",
];

export default function VerifyChallengePage() {
  return (
    <div className="flex flex-col min-h-screen bg-secondary/30">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-32 sm:px-6 lg:px-8">
        <Card className="max-w-2xl mx-auto shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
              <Upload className="h-10 w-10 text-primary" />
            </div>
            <CardTitle className="text-4xl font-extrabold font-headline text-gray-900">Verify Your Challenge</CardTitle>
            <CardDescription className="text-lg mt-2 text-muted-foreground">
              Show us what you've accomplished! Submit your proof of completion below.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8 space-y-8">
            <div className="space-y-2">
              <Label htmlFor="challenge-select" className="text-lg font-semibold">Select Challenge</Label>
              <Select>
                <SelectTrigger id="challenge-select" className="h-12 text-base">
                  <SelectValue placeholder="Choose a challenge you've completed" />
                </SelectTrigger>
                <SelectContent>
                  {completedChallenges.map(challenge => (
                    <SelectItem key={challenge} value={challenge} className="text-base">{challenge}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="image-upload" className="text-lg font-semibold flex items-center gap-2"><ImageIcon className="h-5 w-5"/>Upload Image</Label>
                <Input id="image-upload" type="file" accept="image/*" className="h-12 text-base" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="video-upload" className="text-lg font-semibold flex items-center gap-2"><VideoIcon className="h-5 w-5"/>Upload Video</Label>
                <Input id="video-upload" type="file" accept="video/*" className="h-12 text-base"/>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-lg font-semibold">Description</Label>
              <Textarea id="description" placeholder="Tell us about your experience completing this challenge..." rows={5} className="text-base" />
            </div>

            <Button size="lg" className="w-full h-14 text-xl font-bold">
              <Send className="mr-3 h-6 w-6"/>
              Submit for Verification
            </Button>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
