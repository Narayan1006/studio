import Link from "next/link";
import { Trees, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/challenges", label: "Challenges" },
  { href: "/community", label: "Community" },
  { href: "/learn", label: "Learn" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm border-b">
      <Link href="/" className="flex items-center justify-center" prefetch={false}>
        <Trees className="h-6 w-6 text-primary" />
        <span className="ml-2 font-bold text-xl font-headline">EcoAspire</span>
      </Link>
      <nav className="ml-auto hidden lg:flex gap-6 items-center">
        {navLinks.map(link => (
          <Link key={link.href} href={link.href} className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
            {link.label}
          </Link>
        ))}
         <Button variant="outline" size="sm" asChild>
          <Link href="/profile">
            <Avatar className="h-6 w-6 mr-2">
              <AvatarImage src="https://picsum.photos/seed/avatar/100" alt="User avatar" />
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            Profile
          </Link>
        </Button>
      </nav>
      <div className="ml-auto lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium mt-12">
              <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
                <Trees className="h-6 w-6 text-primary" />
                <span>EcoAspire</span>
              </Link>
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="hover:text-primary">
                  {link.label}
                </Link>
              ))}
               <Link href="/profile" className="hover:text-primary">
                Profile
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
