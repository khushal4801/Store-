import Image from 'next/image';
import { Card, CardContent } from '../components/ui/card';

export interface PromotionalCard {
  id: number;
  title: string;
  description: string;
  imageUrl: string;
  dataAiHint: string;
}

interface PromotionalCardsProps {
  cards: PromotionalCard[];
}

export default function PromotionalCards({ cards }: PromotionalCardsProps) {
  return (
    <section className="mb-16" aria-labelledby="promotional-cards-title">
      <h2 id="promotional-cards-title" className="sr-only">
        Promotions
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.map((card) => (
          <Card key={card.id} className="overflow-hidden rounded-lg shadow-lg group">
            <CardContent className="p-0">
              <div className="relative aspect-[4/3] w-full bg-muted">
                 {card.imageUrl && (
                    <Image
                        src={card.imageUrl}
                        alt={card.title}
                        fill
                        className="object-cover"
                        data-ai-hint={card.dataAiHint}
                    />
                 )}
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold font-headline">
                  {card.title}
                </h3>
                <p className="mt-2 text-muted-foreground">
                  {card.description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
