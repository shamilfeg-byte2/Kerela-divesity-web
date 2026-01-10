import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Shield, Scale, Building, Users, Heart } from "lucide-react";

const laws = [
  {
    name: "Wildlife Protection Act, 1972",
    description: "The primary law protecting wild animals, birds, and plants. Establishes protected areas and prohibits hunting.",
  },
  {
    name: "Forest Conservation Act, 1980",
    description: "Restricts de-reservation of forests and diversion of forest land for non-forest purposes.",
  },
  {
    name: "Environment Protection Act, 1986",
    description: "Umbrella legislation enabling the government to protect and improve environmental quality.",
  },
];

const initiatives = [
  {
    icon: <Building className="h-8 w-8" />,
    title: "Protected Area Network",
    description: "Kerala has 5 national parks and 17 wildlife sanctuaries covering 2,325 km² of protected habitats.",
  },
  {
    icon: <Users className="h-8 w-8" />,
    title: "Community Conservation",
    description: "Eco-Development Committees involve local communities in protection, reducing human-wildlife conflict.",
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: "Species Recovery Programs",
    description: "Targeted conservation for critically endangered species like lion-tailed macaque and Nilgiri tahr.",
  },
];

const threats = [
  "Habitat fragmentation from development",
  "Human-wildlife conflict, especially with elephants",
  "Invasive species like Senna spectabilis",
  "Climate change affecting endemic species",
  "Illegal poaching and wildlife trade",
];

export const ConservationSection = () => {
  return (
    <section id="conservation" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Protecting Wildlife"
          title="Conservation & Protection"
          description="Kerala has been at the forefront of wildlife conservation in India. From grassroots movements to government policies, multiple stakeholders work together to protect this precious natural heritage."
          icon={<Shield className="h-5 w-5" />}
        />

        {/* Laws */}
        <div className="mt-16">
          <div className="flex items-center gap-3 justify-center mb-8">
            <Scale className="h-6 w-6 text-primary" />
            <h3 className="font-display text-2xl font-bold text-foreground">
              Legal Framework
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {laws.map((law, index) => (
              <motion.div
                key={law.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-nature border-t-4 border-primary"
              >
                <h4 className="font-display text-lg font-semibold text-foreground mb-3">
                  {law.name}
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {law.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Conservation Initiatives */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          {initiatives.map((initiative, index) => (
            <motion.div
              key={initiative.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center bg-secondary/50 rounded-xl p-8"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-primary mx-auto mb-4">
                {initiative.icon}
              </div>
              <h4 className="font-display text-xl font-semibold text-foreground mb-3">
                {initiative.title}
              </h4>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {initiative.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Threats & Challenges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-destructive/10 rounded-xl p-8"
        >
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-6">
            Ongoing Challenges
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {threats.map((threat, index) => (
              <motion.span
                key={threat}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card px-4 py-2 rounded-full text-sm text-muted-foreground shadow-nature"
              >
                {threat}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-forest rounded-2xl p-8 md:p-12 text-center"
        >
          <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-4">
            You Can Make a Difference
          </h3>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Support conservation by visiting wildlife sanctuaries responsibly, avoiding single-use 
            plastics, respecting wildlife from a distance, and spreading awareness about Kerala's 
            precious biodiversity. Every action counts in preserving this natural heritage for 
            future generations.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
