import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function ThreeAMSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section
      ref={ref}
      className="section-full noise-overlay flex items-center justify-center relative"
      style={{
        background: "linear-gradient(180deg, #1a1410 0%, #1e1814 50%, #1a1410 100%)",
      }}
    >
      {/* Warm glow spots */}
      <div
        className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(244,196,48,0.4) 0%, transparent 70%)",
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full opacity-15"
        style={{
          background: "radial-gradient(circle, rgba(255,179,71,0.4) 0%, transparent 70%)",
        }}
      />

      <div
        className={`relative z-10 text-center px-6 md:px-16 max-w-3xl transition-all duration-[600ms] ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-10">
          <span className="text-golden">3AM</span> and Still Not Ready to Go Home
        </h2>

        <div className="space-y-4 font-poppins font-light text-lg md:text-xl text-white/80 leading-[1.8]">
          <p>Kora Food Street.</p>
          <p>
            Till <span className="text-golden font-medium">3AM.</span>
          </p>
          <p>Laughing. Eating. Talking about everything and nothing.</p>
          <p className="mt-6 font-playfair italic text-xl md:text-2xl text-golden-light">
            Those nights didn't feel late.
            <br />
            They felt endless.
          </p>
        </div>
      </div>
    </section>
  );
}
