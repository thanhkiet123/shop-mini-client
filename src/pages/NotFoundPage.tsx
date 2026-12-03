import { Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="py-20 text-center">
      <h1 className="mb-2 text-4xl font-bold text-sky-400">404</h1>
      <p className="mb-6 text-lg text-slate-300">
        Không tìm thấy trang bạn yêu cầu.
      </p>
      <Link
        to="/"
        className="inline-block rounded-xl bg-sky-400 px-5 py-2.5 font-semibold text-slate-950 transition hover:bg-sky-300"
      >
        ← Về trang chủ
      </Link>
    </div>
  );
}
