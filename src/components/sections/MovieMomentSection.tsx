import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function MovieMomentSection() {
  const { ref, isVisible } = useScrollReveal(0.2);

  return (
    <section
      ref={ref}
      className="section-full noise-overlay flex items-center justify-center relative bg-warm-dark"
    >
      {/* Subtle cinematic gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(42,36,32,1) 0%, rgba(26,20,16,1) 100%)",
        }}
      />

      <div
        className={`relative z-10 text-center px-6 md:px-16 max-w-3xl transition-all duration-[600ms] ease-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-12">
          Our <span className="text-golden">Movie</span> Moment
        </h2>

        {/* Movie Poster */}
        <div className="flex justify-center mb-10">
          <div
            className="relative group cursor-pointer"
            style={{
              boxShadow: "0 0 30px rgba(244, 196, 48, 0.3), 0 0 60px rgba(244, 196, 48, 0.1)",
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&q=80"
              alt="Blue Star Movie"
              className="w-[260px] md:w-[300px] rounded-xl transition-transform duration-500 group-hover:scale-105"
            />
            {/* Poster overlay with movie title */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded-xl flex flex-col justify-end p-6">
              <p className="font-playfair text-golden text-xl font-bold">Blue Star</p>
              <p className="font-poppins text-white/70 text-sm">Tamil • 2024</p>
            </div>
          </div>
        </div>

        <p className="font-poppins font-light text-white/80 text-lg md:text-xl leading-[1.8]">
          The first movie we watched together in theatre.
          <br />
          I don't remember every scene…
          <br />
          <span className="font-playfair italic text-golden-light text-xl md:text-2xl">
            But I remember sitting next to you.
          </span>
        </p>
      </div>
    </section>
  );
}
