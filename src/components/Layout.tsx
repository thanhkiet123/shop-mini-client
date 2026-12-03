import { Outlet } from "react-router";
import { useCart } from "../hooks/useCart";
import Footer from "./Footer";
import Header from "./Header";
import ToastContainer from "./ToastContainer";

export default function Layout() {
  const { toasts, dismissToast } = useCart();

  return (
    <div
      id="top"
      className="flex min-h-screen flex-col bg-[#0B0F19] text-slate-100"
    >
      <Header />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-7 sm:px-6">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
