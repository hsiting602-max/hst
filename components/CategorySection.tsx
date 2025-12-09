import React from 'react';
import { Category } from '../types';
import LinkCard from './LinkCard';

interface CategorySectionProps {
  category: Category;
}

const CategorySection: React.FC<CategorySectionProps> = ({ category }) => {
  return (
    <section className="mb-12 scroll-mt-24" id={category.id}>
      <div className="flex items-center mb-6 space-x-3">
        <div className="p-2 bg-amber-100 rounded-lg shadow-sm">
          {category.icon}
        </div>
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
          {category.title}
        </h2>
        <div className="flex-grow h-px bg-amber-200/50 ml-4"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {category.items.map((item, index) => (
          <LinkCard key={`${category.id}-${index}`} item={item} />
        ))}
      </div>
    </section>
  );
};

export default CategorySection;