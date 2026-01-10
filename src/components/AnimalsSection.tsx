import { SectionHeading } from "./SectionHeading";
import { AnimalCard } from "./AnimalCard";
import { PawPrint } from "lucide-react";
import elephantImg from "@/assets/elephant-kerala.jpg";
import tigerImg from "@/assets/bengal-tiger.jpg";
import macaqueImg from "@/assets/lion-tailed-macaque.jpg";
import tahrImg from "@/assets/nilgiri-tahr.jpg";
import deerImg from "@/assets/spotted-deer.jpg";

const animals = [
  {
    name: "Asian Elephant",
    scientificName: "Elephas maximus",
    description: "The gentle giants of Kerala's forests. These intelligent creatures are culturally significant and can be seen in Periyar and Wayanad sanctuaries. Kerala is home to the largest population of captive elephants in India.",
    image: elephantImg,
    status: "Endangered",
  },
  {
    name: "Bengal Tiger",
    scientificName: "Panthera tigris tigris",
    description: "The majestic apex predator of Kerala's forests. The Periyar Tiger Reserve is one of the most important tiger habitats in southern India, protecting these magnificent big cats.",
    image: tigerImg,
    status: "Endangered",
  },
  {
    name: "Lion-tailed Macaque",
    scientificName: "Macaca silenus",
    description: "Endemic to the Western Ghats, this striking primate with its silver-white mane is one of the most endangered primates. Silent Valley is their primary sanctuary.",
    image: macaqueImg,
    status: "Endangered",
  },
  {
    name: "Nilgiri Tahr",
    scientificName: "Nilgiritragus hylocrius",
    description: "The state animal of Tamil Nadu, found in Kerala's high-altitude grasslands. Eravikulam National Park hosts the largest population of this mountain ungulate.",
    image: tahrImg,
    status: "Endangered",
  },
  {
    name: "Spotted Deer",
    scientificName: "Axis axis",
    description: "Also known as Chital, these graceful deer are commonly spotted in Kerala's deciduous forests. Their distinctive spotted coat helps them blend into dappled forest light.",
    image: deerImg,
  },
];

export const AnimalsSection = () => {
  return (
    <section id="animals" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Wildlife"
          title="Majestic Mammals of Kerala"
          description="From gentle giants to elusive predators, Kerala's forests shelter an incredible diversity of mammals, many found nowhere else on Earth."
          icon={<PawPrint className="h-5 w-5" />}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {animals.map((animal, index) => (
            <AnimalCard key={animal.name} {...animal} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
