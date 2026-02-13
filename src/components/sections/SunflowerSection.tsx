import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useMemo } from "react";

function Sunflower({ style }: { style: React.CSSProperties }) {
  return (
    <div className="absolute text-5xl md:text-6xl animate-sunflower-float" style={style}>
      🌻
    </div>
  );
}

export default function SunflowerSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  const sunflowers = useMemo(
    () => [
      { top: "10%", left: "8%", animationDelay: "0s", opacity: 0.6 },
      { top: "15%", right: "12%", animationDelay: "2s", opacity: 0.5 },
      { bottom: "20%", left: "15%", animationDelay: "4s", opacity: 0.4 },
      { bottom: "15%", right: "10%", animationDelay: "1s", opacity: 0.5 },
      { top: "50%", left: "5%", animationDelay: "3s", opacity: 0.3 },
      { top: "40%", right: "6%", animationDelay: "5s", opacity: 0.35 },
    ],
    []
  );

  return (
    <section
      ref={ref}
      className="section-full flex items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #f4c430 0%, #ffb347 40%, #f4c430 70%, #ffb347 100%)",
      }}
    >
      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 40% 50%, rgba(255,255,255,0.25) 0%, transparent 60%)",
        }}
      />

      {/* Floating sunflowers */}
      {sunflowers.map((s, i) => (
        <Sunflower key={i} style={s as React.CSSProperties} />
      ))}

      <div
        className={`relative z-10 text-center px-6 md:px-16 max-w-3xl transition-all duration-[600ms] ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="space-y-4 font-poppins font-light text-lg md:text-xl text-warm-dark/80 leading-[1.8]">
          <p className="font-playfair text-2xl md:text-3xl lg:text-4xl font-bold text-warm-dark">
            You love sunflowers.
          </p>
          <p className="text-warm-dark/70">They always turn toward the sun.</p>
        </div>

        <div className="mt-10 space-y-2">
          <p className="font-poppins text-lg md:text-xl text-warm-dark/70">And I…</p>
          <p className="font-playfair italic text-2xl md:text-3xl lg:text-4xl text-warm-dark font-bold">
            I always turn toward you.
          </p>
        </div>
      </div>
    </section>
  );
}
