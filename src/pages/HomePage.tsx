import { useCallback, useEffect, useMemo, useState } from "react";
import Banner from "../components/Banner";
import FilterBar, { type PriceRangeKey } from "../components/FilterBar";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { useDebounce } from "../hooks/useDebounce";
import { getProducts } from "../services/productService";
import {
  filterProducts,
  type SortOrder,
  type StockStatus,
} from "../utils/product";

function getPriceBounds(range: PriceRangeKey): {
  minPrice?: number;
  maxPrice?: number;
} {
  switch (range) {
    case "under_3m":
      return { maxPrice: 3000000 };
    case "3m_8m":
      return { minPrice: 3000000, maxPrice: 8000000 };
    case "over_8m":
      return { minPrice: 8000001 };
    default:
      return {};
  }
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  const [selectedCategory, setSelectedCategory] = useState<string>("Tất cả");
  const [keyword, setKeyword] = useState<string>("");
  const [priceRange, setPriceRange] = useState<PriceRangeKey>("all");
  const [stockStatus, setStockStatus] = useState<StockStatus>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  const debouncedKeyword = useDebounce(keyword, 250);

  // Gọi dữ liệu một lần khi trang được hiển thị
  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setIsInitialLoading(false));
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategory("Tất cả");
    setKeyword("");
    setPriceRange("all");
    setStockStatus("all");
    setSortOrder("default");
  }, []);

  const hasActiveFilters =
    selectedCategory !== "Tất cả" ||
    keyword.trim() !== "" ||
    priceRange !== "all" ||
    stockStatus !== "all" ||
    sortOrder !== "default";

  const filteredProducts = useMemo(() => {
    const { minPrice, maxPrice } = getPriceBounds(priceRange);
    return filterProducts(products, {
      keyword: debouncedKeyword,
      category: selectedCategory === "Tất cả" ? undefined : selectedCategory,
      minPrice,
      maxPrice,
      stockStatus,
      sort: sortOrder,
    });
  }, [
    products,
    debouncedKeyword,
    selectedCategory,
    priceRange,
    stockStatus,
    sortOrder,
  ]);

  const budgetProducts = useMemo(
    () =>
      filterProducts(products, {
        maxPrice: 3000000,
        sort: "asc",
      }),
    [products]
  );

  const lowStockProducts = useMemo(
    () =>
      filterProducts(products, {
        stockStatus: "low_stock",
      }),
    [products]
  );

  const scrollToProducts = () => {
    document.getElementById("featured")?.scrollIntoView({ behavior: "smooth" });
  };

  if (error) {
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center text-rose-400">
        <p className="font-medium">{error}</p>
      </div>
    );
  }

  return (
    <>
      <Banner onShopNow={scrollToProducts} />

      <FilterBar
        products={products}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        keyword={keyword}
        onKeywordChange={setKeyword}
        priceRange={priceRange}
        onPriceRangeChange={setPriceRange}
        stockStatus={stockStatus}
        onStockStatusChange={setStockStatus}
        sortOrder={sortOrder}
        onSortOrderChange={setSortOrder}
        hasActiveFilters={hasActiveFilters}
        onResetFilters={handleResetFilters}
      />

      {isInitialLoading && (
        <p className="mb-4 text-center text-sm text-slate-400">
          Đang tải sản phẩm...
        </p>
      )}

      <ProductList
        id="featured"
        title={
          selectedCategory === "Tất cả"
            ? "Sản phẩm nổi bật"
            : selectedCategory
        }
        items={filteredProducts}
        isLoading={isInitialLoading}
        onResetFilters={hasActiveFilters ? handleResetFilters : undefined}
      />

      {!hasActiveFilters && (
        <>
          <ProductList
            id="budget"
            title="Sản phẩm giá tốt (Dưới 3 triệu)"
            items={budgetProducts}
            isLoading={isInitialLoading}
          />

          <ProductList
            id="low-stock"
            title="Sản phẩm sắp hết hàng"
            items={lowStockProducts}
            isLoading={isInitialLoading}
          />
        </>
      )}
    </>
  );
}
