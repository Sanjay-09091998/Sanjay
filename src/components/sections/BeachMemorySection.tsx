import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useMemo } from "react";

function Particle({ delay, left, size }: { delay: number; left: string; size: number }) {
  return (
    <div
      className="absolute rounded-full bg-golden/40"
      style={{
        width: size,
        height: size,
        left,
        bottom: "10%",
        animation: `float-particle ${18 + Math.random() * 8}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    />
  );
}

export default function BeachMemorySection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  const particles = useMemo(
    () =>
      Array.from({ length: 15 }, (_, i) => ({
        delay: i * 1.5,
        left: `${Math.random() * 100}%`,
        size: 4 + Math.random() * 6,
      })),
    []
  );

  return (
    <section
      ref={ref}
      className="section-full flex items-center justify-center relative"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1476673160081-cf065607f449?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/50" />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <Particle key={i} {...p} />
      ))}

      <div
        className={`relative z-10 text-center px-6 md:px-16 max-w-3xl transition-all duration-[700ms] ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="space-y-4 font-playfair italic text-xl md:text-2xl lg:text-3xl text-white leading-[1.8]">
          <p>I would lie down.</p>
          <p className="text-white/70">Jean shirt. Jean pants.</p>
          <p className="text-white/70">My hands behind my head.</p>
          <p className="text-golden-light">You sitting on my right side.</p>
          <p className="text-white/70">Facing the ocean.</p>
        </div>

        <div className="mt-12 space-y-2 font-poppins font-light text-lg md:text-xl text-white/80">
          <p>Out of all the beautiful views in the world…</p>
          <p className="font-playfair italic text-golden text-2xl md:text-3xl mt-4 golden-glow">
            You were my favorite one.
          </p>
        </div>
      </div>
    </section>
  );
}
