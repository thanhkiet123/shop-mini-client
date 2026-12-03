import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import type { Product } from "../data/products";
import type { SortOrder, StockStatus } from "../utils/product";
import CategoryList from "./CategoryList";

export type PriceRangeKey = "all" | "under_3m" | "3m_8m" | "over_8m";

interface FilterBarProps {
  products: Product[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  keyword: string;
  onKeywordChange: (value: string) => void;
  priceRange: PriceRangeKey;
  onPriceRangeChange: (value: PriceRangeKey) => void;
  stockStatus: StockStatus;
  onStockStatusChange: (value: StockStatus) => void;
  sortOrder: SortOrder;
  onSortOrderChange: (value: SortOrder) => void;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

export default function FilterBar({
  products,
  selectedCategory,
  onSelectCategory,
  keyword,
  onKeywordChange,
  priceRange,
  onPriceRangeChange,
  stockStatus,
  onStockStatusChange,
  sortOrder,
  onSortOrderChange,
  hasActiveFilters,
  onResetFilters,
}: FilterBarProps) {
  return (
    <section
      aria-label="Bộ lọc sản phẩm"
      className="mb-8 rounded-2xl border border-white/10 bg-[#111827]/80 p-4 backdrop-blur-md sm:p-5"
    >
      <div className="flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <CategoryList
            products={products}
            selectedCategory={selectedCategory}
            onSelectCategory={onSelectCategory}
          />

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 transition-all duration-200 hover:border-sky-400/50 hover:text-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400/50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Đặt lại bộ lọc
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={keyword}
              onChange={(e) => onKeywordChange(e.target.value)}
              placeholder="Tìm tên, mô tả sản phẩm..."
              aria-label="Tìm kiếm sản phẩm"
              className="h-10 w-full rounded-xl border border-white/10 bg-[#0B0F19]/80 pl-10 pr-3.5 text-sm text-slate-100 placeholder:text-slate-500 transition-all duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
            />
          </div>

          <div className="relative">
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <select
              value={priceRange}
              onChange={(e) =>
                onPriceRangeChange(e.target.value as PriceRangeKey)
              }
              aria-label="Lọc theo khoảng giá"
              className="h-10 w-full rounded-xl border border-white/10 bg-[#0B0F19]/80 pl-10 pr-3 text-sm text-slate-100 transition-all duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
            >
              <option value="all">Mức giá: Tất cả</option>
              <option value="under_3m">Dưới 3.000.000 ₫</option>
              <option value="3m_8m">3.000.000 ₫ – 8.000.000 ₫</option>
              <option value="over_8m">Trên 8.000.000 ₫</option>
            </select>
          </div>

          <select
            value={stockStatus}
            onChange={(e) =>
              onStockStatusChange(e.target.value as StockStatus)
            }
            aria-label="Lọc theo tình trạng kho"
            className="h-10 w-full rounded-xl border border-white/10 bg-[#0B0F19]/80 px-3.5 text-sm text-slate-100 transition-all duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          >
            <option value="all">Trạng thái: Tất cả</option>
            <option value="in_stock">Còn hàng</option>
            <option value="low_stock">Sắp hết hàng (1–5 sp)</option>
          </select>

          <select
            value={sortOrder}
            onChange={(e) => onSortOrderChange(e.target.value as SortOrder)}
            aria-label="Sắp xếp theo giá"
            className="h-10 w-full rounded-xl border border-white/10 bg-[#0B0F19]/80 px-3.5 text-sm text-slate-100 transition-all duration-200 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
          >
            <option value="default">Sắp xếp: Mặc định</option>
            <option value="asc">Giá: Thấp đến cao</option>
            <option value="desc">Giá: Cao đến thấp</option>
          </select>
        </div>
      </div>
    </section>
  );
}
