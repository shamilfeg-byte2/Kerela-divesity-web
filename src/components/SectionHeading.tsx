import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionHeadingProps {
  badge: string;
  title: string;
  description?: string;
  icon?: ReactNode;
  centered?: boolean;
}

export const SectionHeading = ({
  badge,
  title,
  description,
  icon,
  centered = true,
}: SectionHeadingProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`space-y-4 ${centered ? "text-center" : ""}`}
    >
      <div className={`flex items-center gap-2 ${centered ? "justify-center" : ""}`}>
        {icon && <span className="text-accent">{icon}</span>}
        <span className="text-accent font-medium tracking-widest uppercase text-sm">
          {badge}
        </span>
      </div>
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
        {title}
      </h2>
      {description && (
        <p className="text-muted-foreground text-lg max-w-3xl mx-auto leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
};
