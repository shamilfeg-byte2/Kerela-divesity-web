import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { MapPin, Thermometer, Mountain, Leaf } from "lucide-react";

const features = [
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Strategic Location",
    description: "Nestled along the southwestern Malabar Coast, Kerala spans 38,863 km² between the Arabian Sea and the Western Ghats.",
  },
  {
    icon: <Thermometer className="h-6 w-6" />,
    title: "Tropical Climate",
    description: "Two monsoons bring 3,000mm of annual rainfall, creating ideal conditions for lush rainforests and diverse ecosystems.",
  },
  {
    icon: <Mountain className="h-6 w-6" />,
    title: "Western Ghats",
    description: "One of the world's eight 'hottest hotspots' of biodiversity, older than the Himalayas and home to unique endemic species.",
  },
  {
    icon: <Leaf className="h-6 w-6" />,
    title: "Rich Biodiversity",
    description: "Home to over 25% of India's plant species and thousands of endemic animals found nowhere else on Earth.",
  },
];

export const IntroductionSection = () => {
  return (
    <section id="introduction" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Discover Kerala"
          title="A Paradise of Biodiversity"
          description="Kerala, known as 'God's Own Country,' is a sliver of paradise on India's southwestern coast. Its unique geography creates a magical tapestry of ecosystems that harbor some of the planet's rarest life forms."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card p-6 rounded-xl shadow-nature hover:shadow-nature-card transition-shadow"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mb-4">
                {feature.icon}
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-gradient-forest rounded-2xl p-8 md:p-12 text-primary-foreground"
        >
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
              UNESCO World Heritage Site
            </h3>
            <p className="text-primary-foreground/90 leading-relaxed">
              The Western Ghats of Kerala are recognized as a UNESCO World Heritage Site for their 
              outstanding universal value. These ancient mountains, over 150 million years old, 
              support an exceptional level of biological diversity and endemism. They influence 
              the Indian monsoon weather patterns and are home to at least 325 globally threatened 
              species of flora and fauna.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
