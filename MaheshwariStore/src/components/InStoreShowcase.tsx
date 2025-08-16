import Image from 'next/image';

export interface ShowcaseImage {
  id: string;
  alt: string;
  imageUrl: string;
  dataAiHint: string;
}

interface InStoreShowcaseProps {
  images: ShowcaseImage[];
}

export default function InStoreShowcase({ images }: InStoreShowcaseProps) {
  return (
    <section className="mb-16 bg-accent/20 rounded-lg p-8 md:p-12" aria-labelledby="instore-showcase-title">
      <h2 id="instore-showcase-title" className="text-3xl font-bold text-center mb-8 font-headline tracking-tight">
        In-Store Showcase
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {images.map((image) => (
          <div key={image.id} className="relative aspect-video overflow-hidden rounded-md group shadow-md">
            <Image
              src={image.imageUrl}
              alt={image.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={image.dataAiHint}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
