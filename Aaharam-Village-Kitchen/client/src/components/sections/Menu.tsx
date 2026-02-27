import { motion } from "framer-motion";

const menuCategories = [
  {
    title: "Authentic Veg",
    items: [
      { name: "Aaharam Special Thali", description: "A grand feast on a banana leaf featuring 3 curries, rasam, sambar, pooris, rice, and a traditional sweet.", price: "₹250" },
      { name: "Masala Dosa", description: "Crispy golden crepe served with our signature coconut chutney and sambar.", price: "₹80" },
      { name: "Bisi Bele Bath", description: "A hot, spicy, and tangy lentil rice dish from Karnataka, topped with ghee.", price: "₹120" },
      { name: "Maddur Vada", description: "Crispy fried snack with a savory, spiced onion flavor.", price: "₹60" },
    ]
  },
  {
    title: "Village Specials",
    items: [
      { name: "Jolada Rotti Oota", description: "Traditional North Karnataka meal with sorghum flatbread, ennegayi, and spicy chutneys.", price: "₹180" },
      { name: "Ragi Mudde", description: "Nutritious finger millet balls served with spicy bassaru.", price: "₹150" },
      { name: "Neer Dosa", description: "Soft, lacy rice crepes served with sweet coconut milk and vegetable sagu.", price: "₹90" },
      { name: "Goli Baje", description: "Soft and fluffy Mangalorean fritters perfect for a rainy afternoon.", price: "₹70" },
    ]
  },
  {
    title: "Beverages & Sweets",
    items: [
      { name: "Filter Kaapi", description: "Authentic South Indian degree coffee frothed perfectly.", price: "₹40" },
      { name: "Kashaya", description: "Traditional herbal drink brewed with healing spices.", price: "₹50" },
      { name: "Obbattu (Holige)", description: "Sweet flatbread stuffed with a delicate lentil and jaggery filling.", price: "₹80" },
      { name: "Kesari Bath", description: "Rich semolina dessert infused with saffron, ghee, and cashews.", price: "₹70" },
    ]
  }
];

export function Menu() {
  return (
    <section id="menu" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-4">Our Offerings</h4>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
            A Menu Rooted in Tradition
          </h2>
          <p className="text-foreground/70 text-lg">
            Prepared fresh daily using heritage recipes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {menuCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIdx * 0.15, duration: 0.6 }}
              className="bg-card rounded-3xl p-8 shadow-xl shadow-black/5 border border-border/50 relative"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-6 py-2 rounded-full font-serif font-bold text-lg shadow-lg">
                {category.title}
              </div>
              
              <div className="mt-8 space-y-8">
                {category.items.map((item, idx) => (
                  <div key={idx} className="group">
                    <div className="flex justify-between items-baseline mb-2 border-b border-border/60 border-dashed pb-2">
                      <h3 className="font-serif font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-bold text-secondary ml-4">{item.price}</span>
                    </div>
                    <p className="text-sm text-foreground/60 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
