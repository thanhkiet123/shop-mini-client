import { PackageSearch } from "lucide-react";
import type { Product } from "../data/products";
import ProductCard from "./ProductCard";
import ProductSkeleton from "./ProductSkeleton";

interface ProductListProps {
  id?: string;
  title: string;
  items: Product[];
  isLoading?: boolean;
  onResetFilters?: () => void;
}

export default function ProductList({
  id,
  title,
  items,
  isLoading = false,
  onResetFilters,
}: ProductListProps) {
  return (
    <section id={id} className="mb-12 scroll-mt-20">
      <div className="mb-5 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
        <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          {title}
        </h2>
        <span className="text-sm text-slate-400">{items.length} sản phẩm</span>
      </div>

      {isLoading ? (
        <ProductSkeleton count={4} />
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#111827]/70 px-6 py-12 text-center backdrop-blur-md">
          <PackageSearch className="h-10 w-10 text-slate-500" />
          <p className="text-sm font-medium text-slate-300">
            Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.
          </p>
          {onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-xl border border-sky-400/40 bg-sky-400/15 px-4 py-2 text-xs font-semibold text-sky-300 transition-all duration-200 hover:bg-sky-400 hover:text-slate-950"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
