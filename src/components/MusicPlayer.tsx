import { useState, useEffect, useRef, useCallback } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showButton, setShowButton] = useState(false);

  // Initialize audio element
  useEffect(() => {
    const audio = new Audio();
    audio.loop = true;
    audio.volume = 0.3;
    // Placeholder — user can replace this URL with their own music file
    audio.src = "";
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const startMusic = useCallback(() => {
    if (hasInteracted || !audioRef.current) return;
    setHasInteracted(true);
    setShowButton(true);

    // Only try to play if there's a source
    if (audioRef.current.src && audioRef.current.src !== window.location.href) {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        // Audio source not available yet
        setIsPlaying(false);
      });
    }
  }, [hasInteracted]);

  // Listen for first user interaction
  useEffect(() => {
    const handler = () => startMusic();
    document.addEventListener("click", handler, { once: true });
    document.addEventListener("touchstart", handler, { once: true });
    return () => {
      document.removeEventListener("click", handler);
      document.removeEventListener("touchstart", handler);
    };
  }, [startMusic]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(() => {
        setIsPlaying(false);
      });
    }
  };

  if (!showButton) return null;

  return (
    <button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full 
        bg-warm-dark/80 backdrop-blur-md border border-golden/30
        flex items-center justify-center
        shadow-[0_0_20px_rgba(244,196,48,0.2)]
        hover:shadow-[0_0_30px_rgba(244,196,48,0.4)]
        transition-all duration-300 hover:scale-105"
      aria-label={isPlaying ? "Pause music" : "Play music"}
    >
      {isPlaying ? (
        <Volume2 className="w-5 h-5 text-golden" />
      ) : (
        <VolumeX className="w-5 h-5 text-golden/60" />
      )}
    </button>
  );
}
