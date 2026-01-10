import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Flower2 } from "lucide-react";

const trees = [
  {
    name: "Teak",
    scientificName: "Tectona grandis",
    description: "The 'King of Hardwoods' grows extensively in Kerala's moist deciduous forests. Its durable timber has been prized for shipbuilding and furniture for centuries.",
    uses: "Furniture, shipbuilding, construction",
  },
  {
    name: "Sandalwood",
    scientificName: "Santalum album",
    description: "Highly valued for its fragrant heartwood, sandalwood has been used in traditional medicine and religious ceremonies. Now protected due to overexploitation.",
    uses: "Perfumery, medicine, religious items",
  },
  {
    name: "Coconut Palm",
    scientificName: "Cocos nucifera",
    description: "Called 'Kalpavriksha' (tree of life), the coconut palm is integral to Kerala's identity, economy, and cuisine. Every part of the tree is utilized.",
    uses: "Food, oil, coir, construction",
  },
  {
    name: "Bamboo",
    scientificName: "Bambusa spp.",
    description: "Fast-growing giant grasses form dense thickets in Kerala's forests. They provide food for elephants and material for countless traditional crafts.",
    uses: "Construction, crafts, food, paper",
  },
];

const medicinalPlants = [
  "Ashwagandha - Adaptogenic herb for vitality",
  "Brahmi - Memory enhancement and calm",
  "Turmeric - Anti-inflammatory powerhouse",
  "Neem - Nature's pharmacy for skin health",
  "Cardamom - The 'Queen of Spices' for digestion",
];

const endemicFlora = [
  { name: "Neelakurinji", fact: "Blooms once in 12 years, covering hills in purple" },
  { name: "Nilgiri Lily", fact: "Rare bulbous plant of high-altitude grasslands" },
  { name: "Impatiens species", fact: "Over 100 endemic balsam species in Western Ghats" },
];

export const FloraSection = () => {
  return (
    <section id="flora" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Plant Life"
          title="Trees & Flora of Kerala"
          description="From towering teak forests to delicate orchids, Kerala's plant diversity is staggering. The Western Ghats host over 4,000 flowering plant species, with many found nowhere else on Earth."
          icon={<Flower2 className="h-5 w-5" />}
        />

        {/* Important Trees */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          {trees.map((tree, index) => (
            <motion.div
              key={tree.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-6 shadow-nature hover:shadow-nature-card transition-shadow border-l-4 border-primary"
            >
              <h4 className="font-display text-xl font-semibold text-foreground">
                {tree.name}
              </h4>
              <p className="text-accent text-sm italic mb-3">{tree.scientificName}</p>
              <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                {tree.description}
              </p>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-primary">Uses:</span>
                <span className="text-xs text-muted-foreground">{tree.uses}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Medicinal Plants & Endemic Flora */}
        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-forest rounded-xl p-8 text-primary-foreground"
          >
            <h3 className="font-display text-2xl font-bold mb-4">
              Ayurvedic Treasures
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Kerala is the birthplace of Ayurveda. Its forests are living pharmacies:
            </p>
            <ul className="space-y-3">
              {medicinalPlants.map((plant, index) => (
                <motion.li
                  key={plant}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-2 h-2 bg-gold-warm rounded-full" />
                  <span className="text-sm">{plant}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-card rounded-xl p-8 shadow-nature"
          >
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">
              Endemic Wonders
            </h3>
            <p className="text-muted-foreground mb-6">
              Species found only in the Western Ghats:
            </p>
            <div className="space-y-4">
              {endemicFlora.map((flora, index) => (
                <motion.div
                  key={flora.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="border-b border-border pb-4 last:border-0"
                >
                  <h4 className="font-display text-lg font-semibold text-foreground">
                    {flora.name}
                  </h4>
                  <p className="text-muted-foreground text-sm">{flora.fact}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
