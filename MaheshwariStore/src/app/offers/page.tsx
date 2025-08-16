import Header from '@/components/Header';
import Footer from '@/components/Footer';
import OfferCard, { type Offer } from '@/components/OfferCard';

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
    imageUrl: 'https://placehold.co/600x400/E6E6FA/333333',
    dataAiHint: 'cosmetics sale',
  },
  {
    id: 4,
    title: 'Special Discount on School Supplies',
    description: 'All you need for the new school year at a lower price.',
    imageUrl: 'https://placehold.co/600x400/ADD8E6/333333',
    dataAiHint: 'school supplies sale',
  },
   {
    id: 5,
    title: 'New Deals on Beverages',
    description: 'Quench your thirst with our refreshing beverage deals.',
    imageUrl: '',
    dataAiHint: 'beverage deal',
  },
];

export default function OffersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-4xl font-bold text-center mb-8 font-headline tracking-tight">New Offers</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
