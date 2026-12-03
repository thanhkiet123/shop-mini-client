import type { Product } from "../data/products";
import { getCategories } from "../utils/product";

interface CategoryListProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export default function CategoryList({
  products,
  selectedCategory,
  onSelectCategory,
}: CategoryListProps) {
  const categories = ["Tất cả", ...getCategories(products)];

  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const isActive = selectedCategory === category;
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelectCategory(category)}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-400/60 ${
              isActive
                ? "border-sky-400 bg-sky-400 text-slate-950 shadow-lg shadow-sky-400/20"
                : "border-white/10 bg-[#111827]/80 text-slate-300 hover:border-white/25 hover:bg-white/10 hover:text-white"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
