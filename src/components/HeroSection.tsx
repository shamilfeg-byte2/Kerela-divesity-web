import { motion } from "framer-motion";
import { ChevronDown, TreePine, Bird, Droplets } from "lucide-react";
import heroImage from "@/assets/hero-kerala-forest.jpg";

export const HeroSection = () => {
  const scrollToIntro = () => {
    const element = document.querySelector("#introduction");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Animated Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gold-warm/30 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [null, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="space-y-6"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-gold-warm font-medium tracking-widest uppercase text-sm md:text-base"
          >
            Explore the Natural Heritage of India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-primary-foreground leading-tight"
          >
            Wildlife of Kerala
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="font-display text-xl md:text-2xl lg:text-3xl text-gold-soft italic"
          >
            God's Own Biodiversity
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className="text-primary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto"
          >
            Discover the enchanting rainforests, majestic elephants, and vibrant
            birdlife of Kerala's Western Ghats – one of the world's most precious
            biodiversity hotspots.
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="flex flex-wrap justify-center gap-8 md:gap-12 pt-8"
          >
            <div className="flex items-center gap-3">
              <TreePine className="h-8 w-8 text-gold-warm" />
              <div className="text-left">
                <p className="text-2xl md:text-3xl font-bold text-primary-foreground">15+</p>
                <p className="text-primary-foreground/70 text-sm">Wildlife Sanctuaries</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Bird className="h-8 w-8 text-gold-warm" />
              <div className="text-left">
                <p className="text-2xl md:text-3xl font-bold text-primary-foreground">500+</p>
                <p className="text-primary-foreground/70 text-sm">Bird Species</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Droplets className="h-8 w-8 text-gold-warm" />
              <div className="text-left">
                <p className="text-2xl md:text-3xl font-bold text-primary-foreground">44</p>
                <p className="text-primary-foreground/70 text-sm">Rivers</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          onClick={scrollToIntro}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-primary-foreground/70 hover:text-gold-warm transition-colors"
          >
            <span className="text-sm font-medium">Explore</span>
            <ChevronDown className="h-6 w-6" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
};
