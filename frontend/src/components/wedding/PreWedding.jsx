import { useState, useEffect, useRef } from "react";
import { useLang, asset } from "@/lib/wedding";
import { SectionTitle } from "./SectionTitle";

export function PreWedding() {
  const { t } = useLang();
  const [currentIndex, setCurrentIndex] = useState(0);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  
  // Add your pre-wedding images and videos to frontend/public/assets/ and list them here
  // For videos, use format: { type: 'video', src: 'video.mp4' }
  // For images, use format: { type: 'image', src: 'image.webp' }
  const media = [
    { type: 'image', src: asset("couple.webp") },
    { type: 'image', src: asset("elephants.webp") },
    { type: 'image', src: asset("gopuram.webp") },
    { type: 'image', src: asset("garland.webp") },
    { type: 'image', src: asset("ganesha.webp") },
    // Add your pre-wedding video here:
    // { type: 'video', src: asset("prewedding-video.mp4") },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % media.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + media.length) % media.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 75) {
      nextSlide();
    }
    if (touchEndX.current - touchStartX.current > 75) {
      prevSlide();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section className="relative py-24 overflow-hidden" style={{ background: "linear-gradient(135deg, #FDF8EF 0%, #FAF1E2 100%)" }}>
      <div className="container mx-auto px-4">
        <SectionTitle en="Pre-Wedding Memories" kn="ವಿವಾಹ-ಪೂರ್ವ ನೆನಪುಗಳು" />
        
        <p className="text-center font-label text-sm tracking-[0.4em] text-ink-soft mb-12 uppercase">
          ← {t.swipeSideways || "Swipe Sideways"} →
        </p>

        <div className="max-w-5xl mx-auto">
          <div
            className="relative aspect-[4/3] md:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl bg-white"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Media Track - Images and Videos */}
            <div className="absolute inset-0 flex items-center justify-center">
              {media.map((item, index) => (
                <div
                  key={index}
                  className="absolute w-full h-full transition-all duration-700 ease-out"
                  style={{
                    transform: `translateX(${(index - currentIndex) * 100}%)`,
                    opacity: index === currentIndex ? 1 : 0,
                  }}
                >
                  {item.type === 'video' ? (
                    <video
                      src={item.src}
                      className="w-full h-full object-cover"
                      controls
                      loop
                      playsInline
                      preload="metadata"
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={`Pre-wedding ${index + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Navigation Buttons */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-maroon text-2xl md:text-3xl font-bold transition-all hover:scale-110 z-10"
              aria-label="Previous image"
            >
              ‹
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 hover:bg-white shadow-lg flex items-center justify-center text-maroon text-2xl md:text-3xl font-bold transition-all hover:scale-110 z-10"
              aria-label="Next image"
            >
              ›
            </button>

            {/* Paper grain overlay */}
            <div className="paper-grain pointer-events-none absolute inset-0" />
          </div>

          {/* Dot Navigation */}
          <div className="flex justify-center gap-3 mt-8">
            {media.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full border-2 transition-all ${
                  index === currentIndex
                    ? "bg-maroon border-maroon scale-125"
                    : "bg-transparent border-maroon/40 hover:border-maroon/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          {/* Media Counter */}
          <p className="text-center mt-4 font-body text-ink-soft text-sm">
            {currentIndex + 1} / {media.length}
          </p>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-32 h-32 opacity-10">
        <svg viewBox="0 0 100 100" className="text-maroon spin-slow">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-10 w-24 h-24 opacity-10">
        <svg viewBox="0 0 100 100" className="text-gold spin-slow">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4,4" />
        </svg>
      </div>
    </section>
  );
}
