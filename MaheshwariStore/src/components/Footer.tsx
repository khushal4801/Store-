import Link from "next/link";
import { Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <div className="flex space-x-6">
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact Us</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
            <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
          </div>
          <div className="flex space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-foreground"><Twitter size={20} /></Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground"><Instagram size={20} /></Link>
            <Link href="#" className="text-muted-foreground hover:text-foreground"><Facebook size={20} /></Link>
          </div>
        </div>
        <p className="text-center text-sm text-muted-foreground mt-6">
          © {new Date().getFullYear()} Maheshwari General Store. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
