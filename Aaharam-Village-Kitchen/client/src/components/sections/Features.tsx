import { motion } from "framer-motion";
import { Leaf, HeartHandshake, Utensils, Sprout } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Farm-Fresh Ingredients",
    description: "Sourced locally to ensure the highest quality and support our farming communities."
  },
  {
    icon: Utensils,
    title: "Authentic Taste",
    description: "Traditional recipes and spice blends that capture the true essence of South India."
  },
  {
    icon: HeartHandshake,
    title: "Homely Ambience",
    description: "A peaceful rural setting designed to make you feel relaxed and right at home."
  },
  {
    icon: Sprout,
    title: "Eco-Friendly Serving",
    description: "Served traditionally on banana leaves, respecting both our culture and the earth."
  }
];

export function Features() {
  return (
    <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">Why Choose Us</h2>
          <p className="text-primary-foreground/80 text-lg">
            We believe that food should be made with intention and served with grace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-secondary/20 flex items-center justify-center mb-6 text-secondary">
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-primary-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
