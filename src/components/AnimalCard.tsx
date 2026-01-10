import { motion } from "framer-motion";

interface AnimalCardProps {
  name: string;
  scientificName: string;
  description: string;
  image: string;
  status?: string;
  index: number;
}

export const AnimalCard = ({
  name,
  scientificName,
  description,
  image,
  status,
  index,
}: AnimalCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="group bg-card rounded-xl overflow-hidden shadow-nature-card hover:shadow-nature-elevated transition-all duration-300"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-transparent to-transparent" />
        {status && (
          <span className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-semibold">
            {status}
          </span>
        )}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-xl font-bold text-primary-foreground">
            {name}
          </h3>
          <p className="text-gold-soft italic text-sm">{scientificName}</p>
        </div>
      </div>
      <div className="p-5">
        <p className="text-muted-foreground leading-relaxed text-sm">
          {description}
        </p>
      </div>
    </motion.div>
  );
};
