import Header from "../components/Header";
import PromotionalCards from '../components/PromotionalCards';
import CategorySection from '../components/CategorySection';
import InStoreShowcase from '../components/InStoreShowcase';
import Footer from '../components/Footer';
import StoreLocation from '../components/StoreLocation';
import ContactSection from '../components/ContactSection';
import type { PromotionalCard } from '../components/PromotionalCards';
import type { Category } from '../components/CategoryCard';
import type { ShowcaseImage } from '../components/InStoreShowcase';
import type { Offer } from '../components/OfferCard';
import OfferCard from '../components/OfferCard';

const promotionalCards: PromotionalCard[] = [
  {
    id: 1,
    title: 'Welcome to Maheshwari General Store',
    description: 'Your one-stop shop for everything you need.',
    imageUrl: 'https://placehold.co/600x400/FFFFFF/333333',
    dataAiHint: 'blank canvas'
  },
  {
    id: 2,
    title: 'Back to School Sale',
    description: 'Get ready for the new school year with our amazing deals.',
    imageUrl: 'https://placehold.co/600x400/F0E68C/333333',
    dataAiHint: 'school supplies'
  },
  {
    id: 3,
    title: 'Summer Savings',
    description: 'Enjoy the summer with our special offers.',
    imageUrl: 'https://placehold.co/600x400/FFD700/333333',
    dataAiHint: 'summer sale'
  },
];

const categories: Category[] = [
  { id: 'c1', name: 'Cosmetics', imageUrl: 'https://placehold.co/400x400', dataAiHint: 'lipstick blush' },
  { id: 'b1', name: 'Books', imageUrl: 'https://placehold.co/400x400', dataAiHint: 'book stack' },
  { id: 'ss1', name: 'School Supplies', imageUrl: 'https://placehold.co/400x400', dataAiHint: 'pencils pens' },
  { id: 'cd1', name: 'Cold Drinks', imageUrl: 'https://placehold.co/400x400', dataAiHint: 'soda can' },
  { id: 's1', name: 'Snacks', imageUrl: 'https://placehold.co/400x400', dataAiHint: 'potato chips' },
  { id: 'd1', name: 'Beverages', imageUrl: 'https://placehold.co/400x400', dataAiHint: 'juice bottle' },
];

const showcaseImages: ShowcaseImage[] = [
  { id: 's1', alt: 'A bright and modern cosmetics display in a store.', imageUrl: 'https://placehold.co/600x400', dataAiHint: 'cosmetics display' },
  { id: 's2', alt: 'A cozy bookstore aisle with shelves full of books.', imageUrl: 'https://placehold.co/600x400', dataAiHint: 'bookstore aisle' },
  { id: 's3', alt: 'A display of various nuts and snacks in a store.', imageUrl: 'https://placehold.co/600x400', dataAiHint: 'snack aisle' },
];

const offers: Offer[] = [
  {
    id: 1,
    title: '50% Off on selected Books',
    description: 'Expand your library with our amazing collection of books.',
    imageUrl: 'https://placehold.co/600x400/F0E68C/333333',
    dataAiHint: 'books discount',
  },
  {
    id: 2,
    title: 'Buy One Get One Free on Snacks',
    description: 'Stock up on your favorite snacks. Perfect for movie nights!',
    imageUrl: 'https://placehold.co/600x400/FFD700/333333',
    dataAiHint: 'snacks offer',
  },
  {
    id: 3,
    title: '20% Off on all Cosmetics',
    description: 'Refresh your look with our wide range of cosmetics.',
    imageUrl: 'https://placehold.co/600x400/FFB6C1/333333',
    dataAiHint: 'cosmetics sale',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="relative mb-8 h-64 md:h-96 w-full overflow-hidden rounded-lg">
              <img
                src="https://placehold.co/1200x500"
                alt="Maheshwari General Store Front"
                className="w-full h-full object-cover"
                data-ai-hint="store front"
              />
          </div>
          <PromotionalCards cards={promotionalCards} />
          <div id="offers">
             <section className="mb-16" aria-labelledby="new-offers-title">
                <h2 id="new-offers-title" className="text-3xl font-bold text-center mb-8 font-headline tracking-tight">
                    New Offers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {offers.map((offer) => (
                        <OfferCard key={offer.id} offer={offer} />
                    ))}
                </div>
            </section>
          </div>
          <div id="categories">
            <CategorySection title="Shop by Category" categories={categories} />
          </div>
          <InStoreShowcase images={showcaseImages} />
          <div id="location">
            <StoreLocation />
          </div>
          <div id="contact">
            <ContactSection />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
