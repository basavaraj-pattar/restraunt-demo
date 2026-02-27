import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero traditional indian thali served on banana leaf */}
        <img
          src="https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=2670&auto=format&fit=crop"
          alt="Traditional Indian Food"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/30 backdrop-blur-[2px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-secondary/20 text-secondary-foreground font-semibold text-sm mb-6 border border-secondary/30">
              Welcome to Aaharam
            </span>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-6 text-foreground">
              Savor Udupi-style South Indian cuisine, served with love & tradition.
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-10 leading-relaxed font-medium">
              Authentic Pure Veg dishes that warm every bite. Experience the peaceful rural ambience right in Hubballi.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#reservations"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                Book Your Table
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-background border-2 border-primary/20 text-primary font-bold text-lg hover:border-primary hover:bg-primary/5 transition-all duration-300"
              >
                View Menu
              </a>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative leaf graphic placeholder */}
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
}
