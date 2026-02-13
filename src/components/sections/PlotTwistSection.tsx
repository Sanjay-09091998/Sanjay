import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function PlotTwistSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section
      ref={ref}
      className="section-full flex items-center justify-center relative"
      style={{
        background: "linear-gradient(135deg, #f4c430 0%, #ffb347 50%, #f4c430 100%)",
      }}
    >
      {/* Radial glow to avoid flat */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,255,255,0.2) 0%, transparent 70%)",
        }}
      />

      <div
        className={`relative z-10 text-center px-6 md:px-16 max-w-3xl transition-all duration-[600ms] ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-warm-dark leading-tight mb-10">
          The Plot Twist We Didn't See Coming
        </h2>

        <div className="space-y-4 text-lg md:text-xl font-poppins font-light text-warm-dark/80 leading-[1.8]">
          <p>We met while teaching art together.</p>
          <p>You were focused. Serious. Responsible.</p>
          <p className="mt-2">I was… pretending to be serious.</p>
          <p className="mt-6">
            Somewhere between crayons, paint stains, and shared smiles,
            <br />
            something changed.
          </p>
          <p className="mt-6 font-playfair italic text-xl md:text-2xl text-warm-dark">
            While we were helping them color their world…
            <br />
            you quietly became the brightest color in mine.
          </p>
        </div>
      </div>
    </section>
  );
}
