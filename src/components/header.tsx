import Link from "next/link";
import { Trees, Menu, BarChart, Trophy, Users, Bell, User, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/challenges", label: "Challenges", icon: Trophy },
  { href: "/dashboard", label: "Dashboard", icon: BarChart },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/community", label: "Community", icon: Users },
  { href: "/learn", label: "Learn", icon: Users },
  { href: "/marketplace", label: "Marketplace", icon: Users },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 h-20 flex items-center bg-background/80 backdrop-blur-lg border-b">
      <div className="flex items-center">
        <Link href="/" className="flex items-center justify-center group" prefetch={false}>
            <Trees className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
            <span className="ml-3 font-bold text-2xl font-headline">EcoImmerse</span>
        </Link>
        <div className="hidden lg:flex items-center ml-6 border-l pl-6">
            <nav className="flex gap-6 items-center">
                {navLinks.map(link => (
                <Link key={link.label} href={link.href} className="flex items-center gap-2 text-base font-medium text-gray-700 hover:text-primary transition-colors" prefetch={false}>
                    <link.icon className="h-5 w-5" />
                    {link.label}
                </Link>
                ))}
            </nav>
        </div>
      </div>
      
      <div className="ml-auto flex items-center gap-4">
        <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-6 w-6"/>
            <span className="sr-only">Notifications</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                    <AvatarImage src="https://picsum.photos/seed/user-avatar/100" alt="John Doe" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" forceMount>
            <DropdownMenuLabel className="font-normal">
              <div className="flex flex-col space-y-1">
                <p className="text-sm font-medium leading-none">John Doe</p>
                <p className="text-xs leading-none text-muted-foreground">
                  Level 12
                </p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <span>Log out</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="lg:hidden">
            <Sheet>
            <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="rounded-full">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
                </Button>
            </SheetTrigger>
            <SheetContent side="right">
                <nav className="grid gap-6 text-lg font-medium mt-12">
                <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                    <Trees className="h-8 w-8 text-primary" />
                    <span className="text-xl">EcoImmerse</span>
                </Link>
                {navLinks.map(link => (
                    <Link key={link.label} href={link.href} className="text-gray-700 hover:text-primary transition-colors flex items-center gap-3">
                        <link.icon className="h-5 w-5" />
                        {link.label}
                    </Link>
                ))}
                </nav>
            </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  );
}
