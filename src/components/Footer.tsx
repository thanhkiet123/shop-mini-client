export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0B0F19] py-8 text-sm text-slate-400">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:px-6">
        <div className="space-y-1">
          <p className="font-semibold text-slate-200">
            © {year} ShopMini · Bài tập môn Công nghệ lập trình hiện đại
          </p>
          <p>Thiết bị công nghệ, âm thanh &amp; phụ kiện chính hãng</p>
        </div>
        <div className="space-y-1 sm:text-right">
          <p>Hotline: 1900 0000 · Email: hotro@shopmini.vn</p>
          <p>Bảo hành chính hãng 12 tháng · Hỗ trợ đổi trả 14 ngày</p>
        </div>
      </div>
    </footer>
  );
}
