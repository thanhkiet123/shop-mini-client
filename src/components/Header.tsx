import { ShoppingBag } from "lucide-react";
import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-1 transition-colors duration-200 ${
      isActive
        ? "font-semibold text-sky-400 after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:rounded-full after:bg-sky-400"
        : "text-slate-300 hover:text-sky-400"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0F19]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-xl font-extrabold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-2xl"
        >
          Shop<span className="text-sky-400">Mini</span>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
          <NavLink to="/" end className={navLinkClass}>
            Trang chủ
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            Giới thiệu
          </NavLink>
        </nav>

        {/* Nút Giỏ hàng */}
        <Link
          to="/cart"
          aria-label="Mở giỏ hàng"
          className="group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-[#111827]/90 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-sky-400/60 hover:bg-sky-400 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
        >
          <ShoppingBag className="h-4 w-4 text-sky-400 transition-colors group-hover:text-slate-950" />
          <span>Giỏ hàng</span>
          <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-400 px-1.5 text-xs font-bold text-slate-950 transition-colors group-hover:bg-slate-950 group-hover:text-sky-400">
            {count}
          </span>
        </Link>
      </div>

      {/* Menu Mobile */}
      <nav className="flex items-center justify-center gap-6 border-t border-white/5 py-2 text-xs font-medium md:hidden">
        <NavLink to="/" end className={navLinkClass}>
          Trang chủ
        </NavLink>
        <NavLink to="/about" className={navLinkClass}>
          Giới thiệu
        </NavLink>
      </nav>
    </header>
  );
}
