import Image from 'next/image';

export default function StoreLocation() {
  return (
    <section className="mb-16" aria-labelledby="store-location-title">
      <h2 id="store-location-title" className="text-3xl font-bold text-center mb-8 font-headline tracking-tight">
        Store Location
      </h2>
      <div className="aspect-video w-full relative rounded-lg overflow-hidden shadow-md">
        <Image
          src="https://placehold.co/1200x600"
          alt="Map showing store location"
          fill
          className="object-cover"
          data-ai-hint="city map"
        />
      </div>
      <p className="text-center text-muted-foreground mt-4">
        Visit us at: 123 Main Street, Anytown, State, 12345
      </p>
    </section>
  );
}
