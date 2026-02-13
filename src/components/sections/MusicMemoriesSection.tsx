import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Music } from "lucide-react";

interface Song {
  title: string;
  artist: string;
  color: string;
}

const songs: Song[] = [
  { title: "Mazhai Veyil", artist: "Kamal Haasan", color: "#e74c3c" },
  { title: "Ohoh Kiku Yeruthe", artist: "Rajinikanth", color: "#3498db" },
  { title: "Vaathi Raid", artist: "From Master", color: "#2ecc71" },
  { title: "Vaa Vaathi", artist: "Dhanush", color: "#9b59b6" },
  { title: "Enthan Kai Veesidum", artist: "From Blue Star", color: "#f39c12" },
];

function MusicCard({ song, index, isVisible }: { song: Song; index: number; isVisible: boolean }) {
  return (
    <div
      className={`glass-card rounded-2xl p-6 flex items-center gap-5 group cursor-pointer
        transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(244,196,48,0.3)]
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      style={{
        transitionDelay: isVisible ? `${index * 100}ms` : "0ms",
      }}
    >
      {/* Vinyl disc */}
      <div className="vinyl-container relative flex-shrink-0">
        <div
          className="vinyl-disc w-16 h-16 md:w-20 md:h-20 rounded-full animate-vinyl-spin relative"
          style={{
            background: `conic-gradient(from 0deg, ${song.color}, #1a1410 25%, ${song.color} 50%, #1a1410 75%, ${song.color})`,
          }}
        >
          {/* Center hole */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-5 h-5 md:w-6 md:h-6 rounded-full bg-warm-dark border-2 border-white/20 flex items-center justify-center">
              <div className="w-1.5 h-1.5 rounded-full bg-golden" />
            </div>
          </div>
          {/* Grooves */}
          <div className="absolute inset-2 rounded-full border border-white/5" />
          <div className="absolute inset-4 rounded-full border border-white/5" />
          <div className="absolute inset-6 rounded-full border border-white/5" />
        </div>
      </div>

      {/* Song info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-playfair text-lg md:text-xl font-semibold text-white truncate group-hover:text-golden transition-colors duration-300">
          {song.title}
        </h4>
        <p className="font-poppins text-sm md:text-base text-white/50 font-light">{song.artist}</p>
        {/* Placeholder for audio embed */}
        <div className="mt-3 flex items-center gap-2 text-white/30 text-xs font-poppins">
          <Music className="w-3 h-3" />
          <span>Audio coming soon</span>
        </div>
      </div>
    </div>
  );
}

export default function MusicMemoriesSection() {
  const { ref, isVisible } = useScrollReveal(0.15);

  return (
    <section
      ref={ref}
      className="section-full noise-overlay flex items-center justify-center relative py-16 md:py-0"
      style={{
        background:
          "linear-gradient(180deg, #1a1410 0%, #2a2420 50%, #1a1410 100%)",
      }}
    >
      <div className="relative z-10 w-full max-w-5xl px-6 md:px-12">
        <div
          className={`text-center mb-12 transition-all duration-[600ms] ease-out ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="font-playfair text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
            Our Songs. Our Chaos.{" "}
            <span className="text-golden">Our Memories.</span>
          </h2>
          <p className="font-poppins text-white/50 text-lg font-light italic">
            "Every one of these has a story."
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {songs.map((song, i) => (
            <MusicCard key={song.title} song={song} index={i} isVisible={isVisible} />
          ))}
        </div>
      </div>
    </section>
  );
}
