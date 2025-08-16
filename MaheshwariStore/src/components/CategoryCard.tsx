import Image from 'next/image';
import { Card, CardContent } from '../components/ui/card';

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
  dataAiHint: string;
}

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <div className="text-center">
      <Card className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 rounded-lg">
        <CardContent className="p-0">
          <div className="aspect-square relative overflow-hidden">
            <Image
              src={category.imageUrl}
              alt={category.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={category.dataAiHint}
            />
          </div>
        </CardContent>
      </Card>
      <h3 className="mt-4 font-semibold text-lg">{category.name}</h3>
    </div>
  );
}
