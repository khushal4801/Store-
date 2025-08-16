import CategoryCard, { type Category } from './CategoryCard';

interface CategorySectionProps {
  title: string;
  categories: Category[];
}

export default function CategorySection({ title, categories }: CategorySectionProps) {
  return (
    <section className="mb-16" aria-labelledby={`category-section-${title.toLowerCase().replace(' ', '-')}`}>
      <h2 
        id={`category-section-${title.toLowerCase().replace(' ', '-')}`}
        className="text-3xl font-bold text-center mb-8 font-headline tracking-tight"
      >
        {title}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-8">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
