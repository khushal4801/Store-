import { Store, Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Store className="h-8 w-8 text-primary" />
          <Link href="/" className="text-2xl font-bold tracking-tight font-headline">
            Maheshwari General Store
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <Link href="/#categories" className="hover:text-primary transition-colors">Categories</Link>
          <Link href="/#offers" className="hover:text-primary transition-colors">New Offers</Link>
          <Link href="/#location" className="hover:text-primary transition-colors">Location</Link>
        </nav>
        <div className="flex items-center gap-4">
            <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder="Search"
                    className="pl-10 w-48"
                />
            </div>
            <Link href="/#contact">
              <Button>Contact Us</Button>
            </Link>
        </div>
      </div>
       <div className="container mx-auto px-4 sm:px-6 lg:px-8 pb-4 sm:hidden">
          <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                  type="search"
                  placeholder="Search for products"
                  className="pl-10 w-full"
              />
          </div>
      </div>
    </header>
  );
}

