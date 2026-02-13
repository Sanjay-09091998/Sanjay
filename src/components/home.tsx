import HeroSection from "@/components/sections/HeroSection";
import PlotTwistSection from "@/components/sections/PlotTwistSection";
import MovieMomentSection from "@/components/sections/MovieMomentSection";
import MusicMemoriesSection from "@/components/sections/MusicMemoriesSection";
import BeachMemorySection from "@/components/sections/BeachMemorySection";
import ThreeAMSection from "@/components/sections/ThreeAMSection";
import SunflowerSection from "@/components/sections/SunflowerSection";
import LoveLetterSection from "@/components/sections/LoveLetterSection";
import MusicPlayer from "@/components/MusicPlayer";

function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <PlotTwistSection />
      <MovieMomentSection />
      <MusicMemoriesSection />
      <BeachMemorySection />
      <ThreeAMSection />
      <SunflowerSection />
      <LoveLetterSection />
      <MusicPlayer />
    </div>
  );
}

export default Home;
