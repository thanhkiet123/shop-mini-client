import { ShoppingCart } from "lucide-react";
import { Link } from "react-router";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { add } = useCart();
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock >= 1 && product.stock <= 5;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827]/90 shadow-lg backdrop-blur-md transition-all duration-200 hover:-translate-y-1 hover:border-sky-400/40 hover:shadow-sky-500/10 ${
        isOutOfStock ? "opacity-75" : ""
      }`}
    >
      <Link
        to={`/products/${product.id}`}
        className="relative block overflow-hidden bg-slate-900"
      >
        {isOutOfStock && (
          <span className="absolute right-3 top-3 z-10 rounded-lg bg-rose-500/90 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-sm">
            Hết hàng
          </span>
        )}
        {isLowStock && (
          <span className="absolute right-3 top-3 z-10 rounded-lg bg-amber-400/95 px-2.5 py-1 text-xs font-bold text-slate-950 backdrop-blur-sm">
            Còn {product.stock} sp
          </span>
        )}
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-52 w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          to={`/category/${encodeURIComponent(product.category)}`}
          className="w-fit text-xs font-semibold uppercase tracking-wider text-slate-400 transition-colors hover:text-sky-400"
        >
          {product.category}
        </Link>

        <Link to={`/products/${product.id}`}>
          <h3 className="text-base font-semibold leading-snug text-white transition-colors hover:text-sky-400">
            {product.name}
          </h3>
        </Link>

        {product.description && (
          <p className="mb-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
            {product.description}
          </p>
        )}

        <p className="mt-auto text-lg font-bold text-sky-400">
          {formatPrice(product.price)}
        </p>

        <button
          type="button"
          disabled={isOutOfStock}
          onClick={() => add(product)}
          className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-sky-400 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-400/60 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500"
        >
          <ShoppingCart className="h-4 w-4" />
          {isOutOfStock ? "Hết hàng" : "Thêm vào giỏ"}
        </button>
      </div>
    </article>
  );
}
