import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Users, School, ArrowRight } from "lucide-react"
import Link from "next/link"

const profileTypes = [
    {
        icon: User,
        title: "Individual",
        description: "Start your personal journey to make an impact. Track your progress and earn rewards.",
        cta: "Continue as Individual",
        href: "#"
    },
    {
        icon: Users,
        title: "Team",
        description: "Collaborate with friends, family, or colleagues. Compete in challenges and climb the leaderboard.",
        cta: "Continue as a Team",
        href: "#"
    },
    {
        icon: School,
        title: "School or College",
        description: "Bring EcoImmerse to your campus. Engage students and foster a culture of sustainability.",
        cta: "Continue as an Institution",
        href: "#"
    },
]

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-secondary/30 p-4">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold font-headline text-gray-900">Join EcoImmerse</h1>
        <p className="text-muted-foreground mt-2 text-lg">Choose your profile type to get started.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-3 w-full max-w-6xl">
        {profileTypes.map((profile) => (
          <Card key={profile.title} className="flex flex-col group overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2">
            <CardHeader className="items-center text-center p-8">
              <div className="p-5 bg-primary/10 rounded-full mb-4 group-hover:scale-110 transition-transform">
                <profile.icon className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-3xl font-bold font-headline">{profile.title}</CardTitle>
              <CardDescription className="mt-2 text-base">{profile.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex items-end p-6 bg-secondary/40">
              <Button asChild className="w-full h-12 text-lg font-semibold">
                <Link href={profile.href}>
                    {profile.cta}
                    <ArrowRight className="ml-2 h-5 w-5"/>
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="mt-12">
        <Button variant="link" asChild>
            <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}
