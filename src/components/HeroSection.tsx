import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-restaurant.jpg";

const HeroSection = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 parallax"
        style={{
          transform: `translateY(${scrollY * 0.5}px)`,
        }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroImage})`,
            filter: "brightness(0.7)",
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-foreground/40 via-transparent to-background/60" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <h1 className="font-display text-6xl md:text-8xl font-bold mb-6 animate-fade-in-up text-white drop-shadow-2xl">
          Florida City Restaurant
        </h1>
        <p className="text-xl md:text-2xl mb-8 text-white/95 font-light animate-fade-in-up [animation-delay:0.2s]">
          Experience the finest coastal cuisine in an elegant atmosphere
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up [animation-delay:0.4s]">
          <Button
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg shadow-[0_0_30px_hsl(var(--primary)/0.5)] transition-all duration-300 hover:shadow-[0_0_50px_hsl(var(--primary)/0.7)] hover:scale-105"
          >
            Reserve a Table
          </Button>
          <Link to="/menu">
            <Button
              size="lg"
              variant="outline"
              className="glass-effect text-white border-white/30 hover:bg-white/20 hover:border-primary hover:text-primary px-8 py-6 text-lg transition-all duration-300 hover:scale-105"
            >
              View Menu
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/80 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
