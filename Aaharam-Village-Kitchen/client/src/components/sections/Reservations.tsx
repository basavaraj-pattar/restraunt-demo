import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { api, type ReservationInput } from "@shared/routes";
import { useCreateReservation } from "@/hooks/use-reservations";
import { CalendarDays, Users, Clock, User, Phone } from "lucide-react";

export function Reservations() {
  const mutation = useCreateReservation();
  
  const form = useForm<ReservationInput>({
    resolver: zodResolver(api.reservations.create.input),
    defaultValues: {
      name: "",
      phone: "",
      date: "",
      time: "",
      guests: 2,
    }
  });

  const onSubmit = (data: ReservationInput) => {
    mutation.mutate(data, {
      onSuccess: () => form.reset()
    });
  };

  return (
    <section id="reservations" className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-20 z-0 hidden lg:block"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h4 className="text-secondary font-bold tracking-wider uppercase text-sm mb-4">Book a Table</h4>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              Reserve Your Homely Experience
            </h2>
            <p className="text-foreground/70 text-lg mb-8 leading-relaxed">
              We recommend booking in advance to ensure we have a table ready for you. For parties larger than 20, please contact us directly via phone.
            </p>
            <div className="flex items-center gap-4 text-primary font-serif font-bold text-2xl bg-primary/5 p-6 rounded-2xl border border-primary/10 w-fit">
              <Phone className="w-8 h-8" />
              <span>+91 98765 43210</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card p-8 md:p-10 rounded-3xl shadow-xl shadow-black/5 border border-border/60"
          >
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" /> Full Name
                </label>
                <input
                  {...form.register("name")}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="Your Name"
                />
                {form.formState.errors.name && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" /> Phone Number
                </label>
                <input
                  {...form.register("phone")}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  placeholder="10-digit number"
                />
                {form.formState.errors.phone && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.phone.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-primary" /> Date
                  </label>
                  <input
                    type="date"
                    {...form.register("date")}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                  {form.formState.errors.date && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.date.message}</p>
                  )}
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" /> Time
                  </label>
                  <input
                    type="time"
                    {...form.register("time")}
                    className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                  />
                  {form.formState.errors.time && (
                    <p className="text-destructive text-sm mt-1">{form.formState.errors.time.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-foreground/80 flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" /> Number of Guests
                </label>
                <input
                  type="number"
                  min="1"
                  max="20"
                  {...form.register("guests")}
                  className="w-full px-4 py-3 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                />
                {form.formState.errors.guests && (
                  <p className="text-destructive text-sm mt-1">{form.formState.errors.guests.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={mutation.isPending}
                className="w-full py-4 rounded-xl bg-primary text-primary-foreground font-bold text-lg hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
              >
                {mutation.isPending ? "Confirming..." : "Confirm Reservation"}
              </button>
            </form>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
