import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { useCart } from "../hooks/useCart";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [related, setRelated] = useState<Product[]>([]);
  const [error, setError] = useState("");
  const [loadedId, setLoadedId] = useState<string | undefined>(undefined);
  const [qtyState, setQtyState] = useState<{ id?: string; value: number }>({
    id,
    value: 1,
  });

  const loading = loadedId !== id;
  const quantity = qtyState.id === id ? qtyState.value : 1;

  useEffect(() => {
    let cancelled = false;
    getProducts()
      .then((all) => {
        if (cancelled) return;
        const current = all.find((p) => p.id === Number(id));
        setProduct(current);
        setError("");
        if (current) {
          setRelated(
            all
              .filter(
                (p) => p.category === current.category && p.id !== current.id
              )
              .slice(0, 3)
          );
        } else {
          setRelated([]);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoadedId(id);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <p className="py-16 text-center text-slate-400">
        Đang tải thông tin sản phẩm...
      </p>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-6 text-center text-rose-400">
        <p className="mb-3 font-medium">{error}</p>
        <Link to="/" className="text-sky-400 hover:underline">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="py-16 text-center">
        <p className="mb-4 text-lg text-slate-300">Không tìm thấy sản phẩm.</p>
        <Link to="/" className="text-sky-400 hover:underline">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="space-y-12">
      <div className="grid gap-8 rounded-2xl border border-white/10 bg-[#111827]/80 p-6 backdrop-blur-md md:grid-cols-2">
        <img
          src={product.image}
          alt={product.name}
          className="h-80 w-full rounded-xl object-cover md:h-96"
        />
        <div className="flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <Link
              to={`/category/${encodeURIComponent(product.category)}`}
              className="inline-block rounded-full bg-sky-400/15 px-3 py-1 text-xs font-medium text-sky-400 transition-colors hover:bg-sky-400/25"
            >
              {product.category}
            </Link>
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              {product.name}
            </h1>
            <p className="text-2xl font-semibold text-sky-400">
              {formatPrice(product.price)}
            </p>
            {product.description && (
              <p className="leading-relaxed text-slate-300">
                {product.description}
              </p>
            )}
            <p className="text-sm text-slate-400">
              Tình trạng:{" "}
              {product.stock > 0 ? (
                <span className="text-emerald-400">
                  Còn {product.stock} sản phẩm
                </span>
              ) : (
                <span className="text-rose-400">Hết hàng</span>
              )}
            </p>
          </div>

          {product.stock > 0 && (
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <input
                type="number"
                min={1}
                max={product.stock}
                value={quantity}
                onChange={(e) =>
                  setQtyState({
                    id,
                    value: Math.max(
                      1,
                      Math.min(product.stock, Number(e.target.value) || 1)
                    ),
                  })
                }
                aria-label="Số lượng"
                className="w-20 rounded-xl border border-white/10 bg-[#0B0F19]/80 px-3 py-2.5 text-center text-white focus:border-sky-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => add(product, quantity)}
                className="rounded-xl border border-sky-400/60 px-5 py-2.5 font-medium text-sky-400 transition hover:bg-sky-400/10"
              >
                Thêm vào giỏ
              </button>
              <button
                type="button"
                onClick={handleBuy}
                className="rounded-xl bg-sky-400 px-6 py-2.5 font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                Mua ngay
              </button>
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <ProductList
          title="Sản phẩm tương tự"
          items={related}
          isLoading={false}
        />
      )}
    </div>
  );
}
