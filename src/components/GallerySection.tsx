import { motion } from "framer-motion";
import { SectionHeading } from "./SectionHeading";
import { Camera } from "lucide-react";

import heroImg from "@/assets/hero-kerala-forest.jpg";
import elephantImg from "@/assets/elephant-kerala.jpg";
import tigerImg from "@/assets/bengal-tiger.jpg";
import macaqueImg from "@/assets/lion-tailed-macaque.jpg";
import tahrImg from "@/assets/nilgiri-tahr.jpg";
import deerImg from "@/assets/spotted-deer.jpg";
import hornbillImg from "@/assets/hornbill.jpg";
import kingfisherImg from "@/assets/kingfisher.jpg";
import peacockImg from "@/assets/peacock.jpg";
import silentValleyImg from "@/assets/silent-valley.jpg";
import backwatersImg from "@/assets/backwaters.jpg";
import periyarImg from "@/assets/periyar-river.jpg";

const galleryImages = [
  { src: heroImg, alt: "Kerala Forest Landscape", span: "col-span-2 row-span-2" },
  { src: elephantImg, alt: "Asian Elephant", span: "col-span-1 row-span-1" },
  { src: tigerImg, alt: "Bengal Tiger", span: "col-span-1 row-span-1" },
  { src: hornbillImg, alt: "Malabar Hornbill", span: "col-span-1 row-span-1" },
  { src: peacockImg, alt: "Indian Peacock", span: "col-span-1 row-span-1" },
  { src: silentValleyImg, alt: "Silent Valley", span: "col-span-2 row-span-1" },
  { src: macaqueImg, alt: "Lion-tailed Macaque", span: "col-span-1 row-span-1" },
  { src: kingfisherImg, alt: "Kingfisher", span: "col-span-1 row-span-1" },
  { src: backwatersImg, alt: "Kerala Backwaters", span: "col-span-1 row-span-1" },
  { src: periyarImg, alt: "Periyar River", span: "col-span-1 row-span-1" },
  { src: tahrImg, alt: "Nilgiri Tahr", span: "col-span-1 row-span-1" },
  { src: deerImg, alt: "Spotted Deer", span: "col-span-1 row-span-1" },
];

export const GallerySection = () => {
  return (
    <section id="gallery" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <SectionHeading
          badge="Visual Journey"
          title="Gallery"
          description="A glimpse into the stunning biodiversity of Kerala – from misty rainforests to vibrant wildlife that calls this land home."
          icon={<Camera className="h-5 w-5" />}
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]"
        >
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.alt}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className={`relative rounded-xl overflow-hidden group ${image.span}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-primary-foreground font-display font-semibold">
                    {image.alt}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
