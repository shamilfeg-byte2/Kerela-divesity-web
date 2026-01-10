import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Waves, Droplets } from "lucide-react";
import backwatersImg from "@/assets/backwaters.jpg";
import periyarImg from "@/assets/periyar-river.jpg";

const rivers = [
  {
    name: "Periyar River",
    length: "244 km",
    description: "Kerala's longest river, originating in the Western Ghats. The Periyar Tiger Reserve is named after this life-giving river.",
  },
  {
    name: "Bharathapuzha",
    length: "209 km",
    description: "Known as the Nila River, it's the second longest and is culturally significant, inspiring poets and artists for centuries.",
  },
  {
    name: "Pamba River",
    length: "176 km",
    description: "A sacred river flowing past the famous Sabarimala temple. Its festival bathing rituals draw millions of pilgrims.",
  },
  {
    name: "Chaliyar River",
    length: "169 km",
    description: "Once famous for timber floating from forest areas, it remains important for irrigation and supports diverse aquatic life.",
  },
];

const wetlands = [
  {
    name: "Vembanad Lake",
    description: "India's longest lake, spanning 96.5 km. This Ramsar wetland hosts the famous Nehru Trophy boat race.",
  },
  {
    name: "Ashtamudi Lake",
    description: "The 'Gateway to the Backwaters' with eight arms spreading like an octopus through the landscape.",
  },
  {
    name: "Kumarakom Wetlands",
    description: "A birdwatcher's paradise, especially during winter when migratory birds arrive in thousands.",
  },
];

export const RiversSection = () => {
  return (
    <section id="rivers" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Waterways"
          title="Rivers & Wetlands"
          description="Kerala's 44 rivers and extensive backwater network create unique aquatic ecosystems. These waterways are lifelines for wildlife and have shaped the state's culture and economy."
          icon={<Waves className="h-5 w-5" />}
        />

        {/* Image Gallery */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-xl overflow-hidden h-80"
          >
            <img
              src={periyarImg}
              alt="Periyar River with elephants"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent flex items-end p-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-primary-foreground">
                  Periyar River
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  Elephants gather along its banks in the sanctuary
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative rounded-xl overflow-hidden h-80"
          >
            <img
              src={backwatersImg}
              alt="Kerala Backwaters"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 to-transparent flex items-end p-6">
              <div>
                <h3 className="font-display text-2xl font-bold text-primary-foreground">
                  Backwaters
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  A network of lagoons, lakes, and canals
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Rivers List */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {rivers.map((river, index) => (
            <motion.div
              key={river.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-5 shadow-nature"
            >
              <div className="flex items-center gap-2 mb-3">
                <Droplets className="h-5 w-5 text-river" />
                <h4 className="font-display text-lg font-semibold text-foreground">
                  {river.name}
                </h4>
              </div>
              <span className="text-river text-sm font-medium">{river.length}</span>
              <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
                {river.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Wetlands */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-river/10 rounded-2xl p-8"
        >
          <h3 className="font-display text-2xl font-bold text-foreground text-center mb-8">
            Important Wetland Ecosystems
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {wetlands.map((wetland, index) => (
              <motion.div
                key={wetland.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <h4 className="font-display text-xl font-semibold text-foreground mb-2">
                  {wetland.name}
                </h4>
                <p className="text-muted-foreground text-sm">
                  {wetland.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
