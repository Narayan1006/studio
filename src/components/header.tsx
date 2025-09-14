import Link from "next/link";
import { Trees, Menu, Home as HomeIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const navLinks = [
  { href: "/", label: "Home", icon: HomeIcon },
  { href: "/#features", label: "Features" },
  { href: "/dashboard", label: "Dashboard" },
  { href: "/challenges", label: "Challenges" },
  { href: "/community", label: "Community" },
  { href: "/learn", label: "Learn" },
  { href: "/marketplace", label: "Marketplace" },
];

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 h-20 flex items-center bg-background/80 backdrop-blur-lg border-b">
      <Link href="/" className="flex items-center justify-center group" prefetch={false}>
        <Trees className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
        <span className="ml-3 font-bold text-2xl font-headline">EcoAspire</span>
      </Link>
      <nav className="ml-auto hidden lg:flex gap-6 items-center">
        {navLinks.map(link => (
          <Link key={link.href} href={link.href} className="text-base font-medium text-gray-700 hover:text-primary hover:underline underline-offset-4 transition-colors flex items-center gap-2" prefetch={false}>
            {link.icon && <link.icon className="h-4 w-4" />}
            {link.label}
          </Link>
        ))}
         <Button variant="outline" size="sm" asChild className="rounded-full hover:bg-secondary">
          <Link href="/profile">
            <Avatar className="h-7 w-7 mr-2 border-2 border-primary/50">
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
            <Button variant="outline" size="icon" className="rounded-full">
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle navigation menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium mt-12">
              <Link href="/" className="flex items-center gap-2 text-lg font-semibold mb-4">
                <Trees className="h-8 w-8 text-primary" />
                <span className="text-xl">EcoAspire</span>
              </Link>
              {navLinks.map(link => (
                <Link key={link.href} href={link.href} className="text-gray-700 hover:text-primary transition-colors flex items-center gap-2">
                  {link.icon && <link.icon className="h-5 w-5" />}
                  {link.label}
                </Link>
              ))}
               <Link href="/profile" className="text-gray-700 hover:text-primary transition-colors border-t pt-6 mt-4">
                Profile
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
