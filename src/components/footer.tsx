import Link from "next/link";
import { Trees } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background/80 backdrop-blur-sm py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="#" className="flex items-center gap-2" prefetch={false}>
          <Trees className="h-6 w-6 text-primary" />
          <span className="font-semibold text-lg">EcoImmerse</span>
        </Link>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} EcoImmerse. All rights reserved.
        </p>
        <nav className="flex gap-4 sm:gap-6">
          <Link href="#" className="text-sm hover:underline underline-offset-4" prefetch={false}>
            Features
          </Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4" prefetch={false}>
            About
          </Link>
          <Link href="#" className="text-sm hover:underline underline-offset-4" prefetch={false}>
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
