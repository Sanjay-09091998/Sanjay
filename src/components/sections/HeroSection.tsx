import { useEffect, useState } from "react";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="section-full noise-overlay flex items-center justify-center relative">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1920&q=80')",
        }}
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-6 md:px-12 max-w-4xl transition-all duration-[800ms] ease-out ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-8">
          Our Story Started With Paint Brushes…{" "}
          <span className="text-golden">Not Butterflies.</span>
        </h1>

        <div className="space-y-3 text-lg md:text-xl font-poppins font-light text-white/80 leading-relaxed">
          <p>Two art teachers.</p>
          <p>One NGO.</p>
          <p>A classroom full of children from a children's home.</p>
          <p>And two people who did not plan to fall in love.</p>
        </div>

        <p
          className={`mt-10 font-playfair italic text-golden-light text-2xl md:text-3xl transition-all duration-[800ms] delay-500 ease-out ${
            loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        >
          "But here we are."
        </p>

        {/* Scroll indicator */}
        <div
          className={`mt-16 transition-all duration-[800ms] delay-700 ease-out ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full mx-auto flex justify-center">
            <div className="w-1.5 h-3 bg-golden rounded-full mt-2 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
