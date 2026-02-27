import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 bg-card relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
              {/* about us village rural aesthetic cooking ingredients */}
              <img 
                src="https://images.unsplash.com/photo-1589119908995-c6837fa14848?q=80&w=2670&auto=format&fit=crop"
                alt="Village Kitchen Inspiration" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative frame */}
            <div className="absolute -inset-4 border-2 border-primary/20 rounded-3xl -z-0 translate-x-4 translate-y-4"></div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm">Our Story</h4>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              A return to our roots, celebrating village traditions.
            </h2>
            <div className="space-y-6 text-foreground/70 text-lg leading-relaxed mt-4">
              <p>
                Born from a longing for the simple, unhurried life of rural India, Aaharam brings the soul of a traditional village to Hubballi. Our name translates to "food," but our mission is about nourishment—of the body and the spirit.
              </p>
              <p>
                We serve authentic, pure vegetarian Udupi-style cuisine prepared using recipes passed down through generations. Every dish is crafted from farm-fresh ingredients, slow-cooked to perfection, and served traditionally on a banana leaf.
              </p>
              <p>
                Dining at Aaharam is not just a meal; it's a homely experience filled with the warmth, love, and peaceful ambience of a serene Indian village.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 mt-8 pt-8 border-t border-border">
              <div>
                <p className="font-serif text-4xl font-bold text-primary mb-2">100%</p>
                <p className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Pure Veg</p>
              </div>
              <div>
                <p className="font-serif text-4xl font-bold text-primary mb-2">Farm</p>
                <p className="text-sm font-semibold text-foreground/80 uppercase tracking-wide">Fresh Ingredients</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
