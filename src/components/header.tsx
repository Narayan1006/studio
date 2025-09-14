import Link from "next/link";
import { Trees } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 lg:px-6 h-16 flex items-center bg-background/80 backdrop-blur-sm">
      <Link href="#" className="flex items-center justify-center" prefetch={false}>
        <Trees className="h-6 w-6 text-primary" />
        <span className="sr-only">EcoImmerse</span>
      </Link>
      <span className="ml-2 font-bold text-xl font-headline">EcoImmerse</span>
      <nav className="ml-auto flex gap-4 sm:gap-6">
        <Link href="#features" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Features
        </Link>
        <Link href="#story" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Our Impact
        </Link>
        <Link href="#contact" className="text-sm font-medium hover:underline underline-offset-4" prefetch={false}>
          Contact
        </Link>
        <Button variant="outline" size="sm">Sign In</Button>
      </nav>
    </header>
  );
}
