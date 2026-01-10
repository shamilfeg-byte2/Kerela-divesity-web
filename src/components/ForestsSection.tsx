import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { TreePine, MapPin, Shield, Info } from "lucide-react";
import silentValleyImg from "@/assets/silent-valley.jpg";

const sanctuaries = [
  {
    name: "Silent Valley National Park",
    area: "237 km²",
    highlight: "Last undisturbed tract of evergreen forest",
    description: "Home to lion-tailed macaques, this pristine rainforest was saved from a hydroelectric project by one of India's biggest environmental movements.",
  },
  {
    name: "Periyar Tiger Reserve",
    area: "925 km²",
    highlight: "Tigers, elephants & boat safaris",
    description: "One of India's finest wildlife reserves featuring unique boat safaris on Periyar Lake, offering excellent chances to see wild elephants.",
  },
  {
    name: "Wayanad Wildlife Sanctuary",
    area: "344 km²",
    highlight: "Connected to Nilgiri Biosphere",
    description: "Part of the larger Nilgiri Biosphere Reserve, this sanctuary is a critical elephant corridor connecting populations across state borders.",
  },
  {
    name: "Eravikulam National Park",
    area: "97 km²",
    highlight: "Nilgiri Tahr conservation",
    description: "High-altitude grasslands home to the endangered Nilgiri Tahr. The Neelakurinji flowers bloom here once every 12 years.",
  },
];

const forestTypes = [
  {
    type: "Tropical Evergreen",
    description: "Dense canopy forests receiving over 2500mm rainfall, home to tall trees reaching 45+ meters.",
    color: "bg-forest-deep",
  },
  {
    type: "Semi-Evergreen",
    description: "Transitional forests with a mix of evergreen and deciduous species.",
    color: "bg-forest-mid",
  },
  {
    type: "Moist Deciduous",
    description: "Teak-dominated forests that shed leaves during dry season, allowing light to the forest floor.",
    color: "bg-forest-light",
  },
  {
    type: "Shola Grasslands",
    description: "Unique high-altitude ecosystems with patches of stunted forests in mountain folds.",
    color: "bg-earth-tan",
  },
];

export const ForestsSection = () => {
  return (
    <section id="forests" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Protected Areas"
          title="Forests & Biodiversity Hotspots"
          description="Kerala's forests form part of the Western Ghats biodiversity hotspot, recognized globally for their exceptional concentration of endemic species and ecological significance."
          icon={<TreePine className="h-5 w-5" />}
        />

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 relative rounded-2xl overflow-hidden"
        >
          <img
            src={silentValleyImg}
            alt="Silent Valley Rainforest"
            className="w-full h-[400px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/80 to-transparent flex items-center">
            <div className="p-8 md:p-12 max-w-xl">
              <span className="text-gold-warm text-sm font-medium tracking-widest uppercase">
                Featured Sanctuary
              </span>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mt-2 mb-4">
                Silent Valley
              </h3>
              <p className="text-primary-foreground/90">
                Often called the cradle of evolution, Silent Valley's primeval rainforests 
                have remained undisturbed for millions of years, preserving species that 
                evolved before India collided with Asia.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Forest Types */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-8">
            Types of Forests
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {forestTypes.map((forest, index) => (
              <motion.div
                key={forest.type}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl overflow-hidden shadow-nature"
              >
                <div className={`h-2 ${forest.color}`} />
                <div className="p-5">
                  <h4 className="font-display text-lg font-semibold text-foreground mb-2">
                    {forest.type}
                  </h4>
                  <p className="text-muted-foreground text-sm">
                    {forest.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sanctuaries Grid */}
        <div className="mt-16">
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-8">
            Major Wildlife Sanctuaries
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {sanctuaries.map((sanctuary, index) => (
              <motion.div
                key={sanctuary.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-nature hover:shadow-nature-card transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h4 className="font-display text-xl font-semibold text-foreground">
                      {sanctuary.name}
                    </h4>
                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {sanctuary.area}
                      </span>
                    </div>
                  </div>
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <Info className="h-4 w-4 text-accent" />
                  <span className="text-accent text-sm font-medium">
                    {sanctuary.highlight}
                  </span>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {sanctuary.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
