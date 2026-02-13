import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";
import { X } from "lucide-react";

export default function LoveLetterSection() {
  const { ref, isVisible } = useScrollReveal(0.2);
  const [showModal, setShowModal] = useState(false);

  return (
    <section
      ref={ref}
      className="section-full flex items-center justify-center relative bg-black"
    >
      {/* Subtle warm glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(244,196,48,0.05) 0%, transparent 60%)",
        }}
      />

      <div
        className={`relative z-10 text-center px-6 md:px-16 max-w-3xl transition-all duration-[700ms] ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="space-y-4 font-playfair italic text-xl md:text-2xl lg:text-3xl text-golden leading-[1.8] golden-glow">
          <p>If I had to choose again…</p>
          <p>I would still choose you.</p>
          <p>In every lifetime.</p>
          <p>Every version of me.</p>
          <p>Every version of you.</p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className={`mt-14 px-8 py-4 bg-transparent border-2 border-golden text-golden font-playfair text-lg md:text-xl
            rounded-full cursor-pointer transition-all duration-300
            hover:scale-[1.02] hover:bg-golden/10 animate-glow-pulse
            ${isVisible ? "opacity-100 translate-y-0 delay-300" : "opacity-0 translate-y-5"}`}
        >
          Will you keep sitting on my right side forever?
        </button>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
          onClick={() => setShowModal(false)}
        >
          <div
            className="relative bg-warm-dark border border-golden/30 rounded-2xl p-10 md:p-14 max-w-lg mx-6
              shadow-[0_0_60px_rgba(244,196,48,0.3)] animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="font-playfair italic text-2xl md:text-3xl text-golden text-center leading-[1.6] golden-glow">
              Forever starts every day with you.
            </p>

            <div className="mt-8 flex justify-center">
              <span className="text-4xl">💛</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
