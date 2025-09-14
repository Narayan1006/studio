import Link from "next/link";
import { Trees, Twitter, Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background py-12 w-full shrink-0 items-center px-4 md:px-6 border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <Link href="/" className="flex items-center gap-2 mb-4 group" prefetch={false}>
            <Trees className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-semibold text-2xl font-headline">EcoAspire</span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-xs">
            Gamified environmental learning for a brighter future. Join us in making a difference, one challenge at a time.
          </p>
        </div>
        <div className="flex flex-col items-center">
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-3">
                <Link href="/#features" className="text-base text-muted-foreground hover:text-primary hover:underline underline-offset-4" prefetch={false}>
                    Features
                </Link>
                <Link href="/dashboard" className="text-base text-muted-foreground hover:text-primary hover:underline underline-offset-4" prefetch={false}>
                    Dashboard
                </Link>
                <Link href="/challenges" className="text-base text-muted-foreground hover:text-primary hover:underline underline-offset-4" prefetch={false}>
                    Challenges
                </Link>
                <Link href="/contact" className="text-base text-muted-foreground hover:text-primary hover:underline underline-offset-4" prefetch={false}>
                    Contact
                </Link>
            </nav>
        </div>
        <div className="flex flex-col items-center md:items-end">
          <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
          <div className="flex gap-4">
            <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
            <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
            <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
          </div>
          <p className="text-sm text-muted-foreground mt-8">
            © {new Date().getFullYear()} EcoAspire. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
