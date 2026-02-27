import { motion } from "framer-motion";

const images = [
  {
    url: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1000&auto=format&fit=crop",
    alt: "South Indian Thali",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-2"
  },
  {
    url: "https://images.unsplash.com/photo-1605333396914-2323efc298c5?q=80&w=1000&auto=format&fit=crop",
    alt: "Dosa Serving",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1589301760014-d929f39ce9b0?q=80&w=1000&auto=format&fit=crop",
    alt: "Rustic Indian Ingredients",
    colSpan: "md:col-span-1",
    rowSpan: "md:row-span-1"
  },
  {
    url: "https://images.unsplash.com/photo-1621217734195-2ebcf33cf628?q=80&w=1000&auto=format&fit=crop",
    alt: "Filter Coffee",
    colSpan: "md:col-span-2",
    rowSpan: "md:row-span-1"
  }
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-4">Glimpse</h4>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">
              Visuals of Tradition
            </h2>
          </div>
          <p className="text-foreground/70 text-lg md:max-w-sm">
            Experience the vibrant colors and rustic charm of our village-themed setting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-[800px] md:h-[600px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.5 }}
              className={`rounded-2xl overflow-hidden relative group ${img.colSpan} ${img.rowSpan}`}
            >
              <img
                src={img.url}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <p className="absolute bottom-6 left-6 text-white font-serif font-bold text-lg opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                {img.alt}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
