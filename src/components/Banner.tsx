import { useEffect, useState } from "react";
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";

interface BannerProps {
  onShopNow?: () => void;
}

interface Slide {
  id: number;
  badge: string;
  title: string;
  description: string;
  buttonText: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    badge: "Ưu đãi tuần này",
    title: "Siêu Sale Công Nghệ – Giảm Đến 30%",
    description:
      "Săn ngay phụ kiện, thiết bị văn phòng và đồ công nghệ chính hãng với mức giá tốt nhất trong tháng.",
    buttonText: "Mua ngay",
    image:
      "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    badge: "Bộ sưu tập mới",
    title: "Âm Thanh Đỉnh Cao – Trải Nghiệm Sống Động",
    description:
      "Tai nghe chống ồn và loa di động từ Sony, Marshall giúp nâng tầm không gian làm việc và giải trí.",
    buttonText: "Khám phá ngay",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    badge: "Setup Góc Làm Việc",
    title: "Bàn Phím Cơ & Màn Hình Chuẩn Đồ Họa",
    description:
      "Tối ưu hiệu suất mỗi ngày với hệ sinh thái Keychron, Logitech và Dell UltraSharp.",
    buttonText: "Xem sản phẩm",
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=80",
  },
];

export default function Banner({ onShopNow }: BannerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 4500);

    return () => window.clearInterval(timer);
  }, []);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const currentSlide = slides[currentIndex];

  return (
    <section
      className="relative mb-8 flex min-h-[290px] items-center overflow-hidden rounded-3xl border border-white/10 bg-cover bg-center px-6 py-10 shadow-2xl transition-all duration-500 sm:min-h-[330px] sm:px-14"
      style={{
        backgroundImage: `linear-gradient(100deg, rgba(11, 15, 25, 0.94) 40%, rgba(17, 24, 39, 0.65) 100%), url("${currentSlide.image}")`,
      }}
    >
      <div
        key={currentSlide.id}
        className="relative z-10 flex max-w-xl flex-col items-start gap-3.5"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5" />
          {currentSlide.badge}
        </span>

        <h1 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
          {currentSlide.title}
        </h1>

        <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
          {currentSlide.description}
        </p>

        <button
          type="button"
          onClick={onShopNow}
          className="mt-2 inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-sky-400/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-sky-400/70"
        >
          {currentSlide.buttonText}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={prevSlide}
        aria-label="Slide trước"
        className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0F19]/60 text-white backdrop-blur-md transition-all duration-200 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Slide tiếp theo"
        className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0F19]/60 text-white backdrop-blur-md transition-all duration-200 hover:border-sky-400 hover:bg-sky-400 hover:text-slate-950 focus:outline-none focus:ring-2 focus:ring-sky-400/60"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentIndex(index)}
            aria-label={`Chuyển đến slide ${index + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "w-7 bg-sky-400"
                : "w-2.5 bg-white/35 hover:bg-white/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
