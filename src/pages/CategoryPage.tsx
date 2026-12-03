import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProductsByCategory } from "../services/productService";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = name ?? "";

  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState("");
  const [loadedCategory, setLoadedCategory] = useState<string | null>(null);

  const loading = loadedCategory !== categoryName;

  useEffect(() => {
    let cancelled = false;
    getProductsByCategory(categoryName)
      .then((data) => {
        if (!cancelled) {
          setProducts(data);
          setError("");
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoadedCategory(categoryName);
      });

    return () => {
      cancelled = true;
    };
  }, [categoryName]);

  if (!loading && error) {
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center text-rose-400">
        <p className="mb-3 font-medium">{error}</p>
        <Link to="/" className="text-sky-400 hover:underline">
          ← Quay lại tất cả sản phẩm
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        to="/"
        className="inline-block text-sm text-sky-400 hover:underline"
      >
        ← Quay lại tất cả sản phẩm
      </Link>
      <ProductList
        title={`Danh mục: ${categoryName}`}
        items={products}
        isLoading={loading}
      />
    </div>
  );
}
