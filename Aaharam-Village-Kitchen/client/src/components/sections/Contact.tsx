import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type InquiryInput } from "@shared/routes";
import { useCreateInquiry } from "@/hooks/use-inquiries";

export function Contact() {
  const mutation = useCreateInquiry();
  
  const form = useForm<InquiryInput>({
    resolver: zodResolver(api.inquiries.create.input),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    }
  });

  const onSubmit = (data: InquiryInput) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <section id="contact" className="py-24 bg-card border-t border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Map & Location */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col h-full"
          >
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-4">Location</h4>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Find Us Here
            </h2>
            <p className="text-foreground/70 mb-8">
              Nestled in the heart of Hubballi, Aaharam offers a tranquil escape from the city bustle.
            </p>
            
            <div className="flex-1 min-h-[400px] w-full rounded-3xl overflow-hidden shadow-lg border border-border">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15383.08018318047!2d75.1278149!3d15.3562306!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb8d73b2243d4c3%3A0xc3f17ff5cf32f505!2sDeshpande%20Nagar%2C%20Hubballi%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1699999999999!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Aaharam Location Map"
              ></iframe>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-4">Contact Us</h4>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-6">
              Have a Question?
            </h2>
            <p className="text-foreground/70 mb-8">
              Reach out for event hosting, special requests, or general inquiries. We'd love to hear from you.
            </p>

            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 bg-background p-8 rounded-3xl border border-border shadow-sm">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80">Full Name</label>
                <input
                  {...form.register("name")}
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="Your Name"
                />
                {form.formState.errors.name && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80">Email</label>
                  <input
                    type="email"
                    {...form.register("email")}
                    className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="your@email.com"
                  />
                  {form.formState.errors.email && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.email.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80">Phone</label>
                  <input
                    {...form.register("phone")}
                    className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                    placeholder="10-digit number"
                  />
                  {form.formState.errors.phone && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.phone.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80">Message</label>
                <textarea
                  {...form.register("message")}
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none resize-none"
                  placeholder="How can we help you?"
                />
                {form.formState.errors.message && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="px-8 py-4 rounded-xl bg-foreground text-background font-bold text-lg hover:bg-foreground/90 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed w-full md:w-auto"
              >
                {mutation.isPending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
