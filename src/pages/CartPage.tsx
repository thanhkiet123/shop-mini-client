import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="mb-4 text-lg text-slate-400">
          Giỏ hàng của bạn đang trống.
        </p>
        <Link
          to="/"
          className="inline-block rounded-xl bg-sky-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-sky-300"
        >
          ← Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">Giỏ hàng của bạn</h1>
        <button
          type="button"
          onClick={clear}
          className="rounded-xl border border-rose-500/40 px-3.5 py-1.5 text-sm font-medium text-rose-400 transition hover:bg-rose-500/10"
        >
          Xóa hết
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#111827]/80 backdrop-blur-md">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/10 bg-[#0B0F19]/60 text-slate-400">
            <tr>
              <th className="px-4 py-3.5">Sản phẩm</th>
              <th className="px-4 py-3.5">Đơn giá</th>
              <th className="px-4 py-3.5">Số lượng</th>
              <th className="px-4 py-3.5">Thành tiền</th>
              <th className="px-4 py-3.5 text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {items.map(({ product, quantity }) => (
              <tr key={product.id} className="hover:bg-white/5">
                <td className="px-4 py-4">
                  <Link
                    to={`/products/${product.id}`}
                    className="flex items-center gap-3 font-medium text-white hover:text-sky-400"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <span>{product.name}</span>
                  </Link>
                </td>
                <td className="px-4 py-4 text-slate-300">
                  {formatPrice(product.price)}
                </td>
                <td className="px-4 py-4">
                  <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#0B0F19]/80">
                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, quantity - 1)}
                      className="px-3 py-1 text-slate-300 hover:text-white"
                      aria-label="Giảm số lượng"
                    >
                      −
                    </button>
                    <span className="px-3 py-1 font-medium text-white">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => changeQuantity(product.id, quantity + 1)}
                      disabled={quantity >= product.stock}
                      className="px-3 py-1 text-slate-300 hover:text-white disabled:opacity-40"
                      aria-label="Tăng số lượng"
                    >
                      +
                    </button>
                  </div>
                </td>
                <td className="px-4 py-4 font-semibold text-sky-400">
                  {formatPrice(product.price * quantity)}
                </td>
                <td className="px-4 py-4 text-right">
                  <button
                    type="button"
                    onClick={() => remove(product.id)}
                    className="text-rose-400 hover:underline"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col items-end justify-between gap-4 rounded-2xl border border-white/10 bg-[#111827]/80 p-6 backdrop-blur-md sm:flex-row sm:items-center">
        <div className="text-lg text-slate-300">
          Tổng thanh toán:{" "}
          <strong className="text-2xl text-sky-400">
            {formatPrice(total)}
          </strong>
        </div>
        <button
          type="button"
          disabled
          className="cursor-not-allowed rounded-xl bg-slate-800 px-6 py-3 font-medium text-slate-400"
        >
          Đặt hàng (buổi 7)
        </button>
      </div>
    </div>
  );
}
