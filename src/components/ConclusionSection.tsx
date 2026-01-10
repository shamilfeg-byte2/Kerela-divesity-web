import { motion } from "framer-motion";
import { Leaf, ArrowUp } from "lucide-react";

export const ConclusionSection = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="flex justify-center mb-6">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <Leaf className="h-16 w-16 text-primary" />
            </motion.div>
          </div>

          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Preserving God's Own Biodiversity
          </h2>

          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p className="text-lg">
              Kerala's wildlife is not just a state treasure but a global heritage. The Western Ghats, 
              with their ancient forests and unique species, remind us of our planet's incredible 
              capacity for life and diversity.
            </p>
            <p className="text-lg">
              As we face unprecedented environmental challenges, protecting these ecosystems becomes 
              ever more crucial. Each species lost is a loss for all humanity – a thread removed from 
              the intricate tapestry of life that sustains us all.
            </p>
            <p className="text-lg">
              The responsibility lies with each of us – to learn, to appreciate, and to act. By 
              understanding the value of Kerala's wildlife, we take the first step towards ensuring 
              that future generations can also marvel at the elephant's gentle wisdom, the tiger's 
              fierce grace, and the hornbill's echoing call.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 p-8 bg-gradient-forest rounded-2xl text-primary-foreground"
          >
            <blockquote className="font-display text-xl md:text-2xl italic">
              "In every walk with nature, one receives far more than he seeks."
            </blockquote>
            <p className="mt-4 text-gold-soft">— John Muir</p>
          </motion.div>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-12 inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors"
          >
            <ArrowUp className="h-5 w-5" />
            Back to Top
          </motion.button>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-16 border-t border-border pt-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm">
            Wildlife of Kerala – An educational resource celebrating God's Own Biodiversity
          </p>
          <p className="text-muted-foreground text-xs mt-2">
            Created with 💚 for nature lovers and students everywhere
          </p>
        </div>
      </div>
    </section>
  );
};
