import Image from 'next/image';
import { Card, CardContent } from '../components/ui/card';

export interface Offer {
  id: number;
  title: string;
  description: string;
  imageUrl?: string;
  dataAiHint: string;
}

interface OfferCardProps {
  offer: Offer;
}

export default function OfferCard({ offer }: OfferCardProps) {
  const hasImage = !!offer.imageUrl?.trim();
  console.log("OfferCard props:", offer);

  return (
    <Card className="overflow-hidden rounded-lg shadow-lg group">
      <CardContent className="p-0">
        <div className="relative aspect-[4/3] w-full bg-muted flex items-center justify-center">
          {hasImage ? (
            <Image
              src={offer.imageUrl!}
              alt={offer.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={offer.dataAiHint}
            />
          ) : (
            <Image
              src="https://placehold.co/600x400?text=No+Image"
              alt="No Offer Available"
              fill
              className="object-cover opacity-70"
            />
          )}
        </div>
        <div className="p-6">
          <h3 className="text-2xl font-bold font-headline mb-2">
            {offer.title}
          </h3>
          <p className="text-muted-foreground">
            {offer.description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
