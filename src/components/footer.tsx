import Link from "next/link";
import { Trees, Twitter, Facebook, Instagram, Linkedin, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary/60 py-12 w-full shrink-0 items-center px-4 md:px-6 border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col">
          <Link href="/" className="flex items-center gap-2 mb-4 group" prefetch={false}>
            <Trees className="h-8 w-8 text-primary transition-transform duration-300 group-hover:rotate-12" />
            <span className="font-semibold text-2xl font-headline">EcoImmerse</span>
          </Link>
          <p className="text-sm text-muted-foreground max-w-xs">
            Join our community to make a difference. Let's work together to build a sustainable future for generations to come.
          </p>
           <div className="flex gap-4 mt-4">
            <Link href="#" aria-label="LinkedIn">
                <Linkedin className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
            <Link href="#" aria-label="Twitter">
                <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
            <Link href="#" aria-label="Github">
                <Github className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
            </Link>
          </div>
        </div>
        
        <div>
            <h4 className="font-semibold text-lg mb-4">About Us</h4>
            <nav className="flex flex-col gap-3">
                <Link href="#" className="text-base text-muted-foreground hover:text-primary" prefetch={false}>
                    Our Mission
                </Link>
                <Link href="#" className="text-base text-muted-foreground hover:text-primary" prefetch={false}>
                    Team
                </Link>
                <Link href="#" className="text-base text-muted-foreground hover:text-primary" prefetch={false}>
                    Testimonials
                </Link>
                 <Link href="#" className="text-base text-muted-foreground hover:text-primary" prefetch={false}>
                    Careers
                </Link>
            </nav>
        </div>

        <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <nav className="flex flex-col gap-3">
                <p className="text-base text-muted-foreground">New Delhi, India</p>
                <p className="text-base text-muted-foreground">contact@ecoimmerse.com</p>
                <p className="text-base text-muted-foreground">+91 12345 67890</p>
            </nav>
        </div>

        <div>
            <h4 className="font-semibold text-lg mb-4">Follow Us</h4>
             <div className="flex gap-4">
                <Link href="#" aria-label="Facebook">
                    <Facebook className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
                </Link>
                <Link href="#" aria-label="Instagram">
                    <Instagram className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
                </Link>
                 <Link href="#" aria-label="Twitter">
                    <Twitter className="h-6 w-6 text-muted-foreground hover:text-primary transition-colors"/>
                </Link>
            </div>
        </div>
      </div>
       <div className="container mx-auto text-center mt-12 border-t pt-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EcoImmerse. All rights reserved.
          </p>
        </div>
    </footer>
  );
}
