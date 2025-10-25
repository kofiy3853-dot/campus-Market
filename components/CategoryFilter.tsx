
import React from 'react';

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ categories, selectedCategory, setSelectedCategory }) => {
  return (
    <div className="bg-surface p-6 rounded-lg shadow-md">
      <h3 className="text-lg font-semibold text-on-surface mb-4 border-b pb-2">Categories</h3>
      <ul className="space-y-2">
        {categories.map(category => (
          <li key={category}>
            <button
              onClick={() => setSelectedCategory(category)}
              className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                selectedCategory === category
                  ? 'bg-primary text-white'
                  : 'text-on-surface-secondary hover:bg-gray-100 hover:text-on-surface'
              }`}
            >
              {category}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoryFilter;
   