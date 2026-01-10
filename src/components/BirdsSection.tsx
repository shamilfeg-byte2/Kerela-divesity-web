import { SectionHeading } from "./SectionHeading";
import { AnimalCard } from "./AnimalCard";
import { Bird } from "lucide-react";
import hornbillImg from "@/assets/hornbill.jpg";
import kingfisherImg from "@/assets/kingfisher.jpg";
import peacockImg from "@/assets/peacock.jpg";

const birds = [
  {
    name: "Malabar Great Hornbill",
    scientificName: "Buceros bicornis",
    description: "The spectacular Malabar Hornbill is known for its impressive casque and loud calls echoing through the rainforest canopy. These magnificent birds play a crucial role in seed dispersal.",
    image: hornbillImg,
    status: "Near Threatened",
  },
  {
    name: "Common Kingfisher",
    scientificName: "Alcedo atthis",
    description: "A flash of brilliant blue and orange along Kerala's waterways, the kingfisher is a master fisher. The backwaters and rivers provide perfect hunting grounds for these colorful birds.",
    image: kingfisherImg,
  },
  {
    name: "Indian Peafowl",
    scientificName: "Pavo cristatus",
    description: "India's national bird displays its magnificent tail feathers during monsoon courtship dances. Their haunting calls are a familiar sound in Kerala's forests and temple grounds.",
    image: peacockImg,
  },
];

export const BirdsSection = () => {
  return (
    <section id="birds" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Avian Wonders"
          title="Birds of Kerala"
          description="With over 500 species including rare endemics and spectacular migrants, Kerala is a birdwatcher's paradise. From the Western Ghats to the backwaters, every habitat teems with avian life."
          icon={<Bird className="h-5 w-5" />}
        />

        <div className="grid md:grid-cols-3 gap-6 mt-16">
          {birds.map((bird, index) => (
            <AnimalCard key={bird.name} {...bird} index={index} />
          ))}
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-card p-6 rounded-xl shadow-nature">
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">
              Endemic Species
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              The Western Ghats host numerous endemic bird species found nowhere else:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full" />
                Nilgiri Flycatcher - A beautiful blue bird of the high hills
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full" />
                Malabar Trogon - Colorful forest dweller with a distinctive call
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full" />
                White-bellied Treepie - A vocal member of the crow family
              </li>
            </ul>
          </div>

          <div className="bg-card p-6 rounded-xl shadow-nature">
            <h3 className="font-display text-xl font-semibold text-foreground mb-3">
              Migratory Birds
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Kerala's wetlands attract thousands of migratory birds each winter:
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-river rounded-full" />
                Greater Flamingos - Pink visitors to coastal mudflats
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-river rounded-full" />
                Northern Pintail - Elegant ducks from Central Asia
              </li>
              <li className="flex items-center gap-2">
                <span className="w-2 h-2 bg-river rounded-full" />
                Eurasian Spoonbills - Distinctive wading birds
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
