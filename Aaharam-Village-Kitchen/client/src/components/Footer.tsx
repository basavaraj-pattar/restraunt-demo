import { Instagram, MapPin, Phone, Mail, Clock } from "lucide-react";
import logo from "@assets/logo_1772205323436.png";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand */}
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl backdrop-blur-sm">
              <img src={logo} alt="Aaharam Logo" className="w-12 h-12 object-contain brightness-0 invert" />
              <span className="font-serif text-2xl font-bold">Aaharam</span>
            </div>
            <p className="text-primary-foreground/80 mt-2 leading-relaxed">
              Experience the authentic taste of rural India, served with tradition and warmth in the heart of Hubballi.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 shrink-0 mt-1" />
                <span>Deshpande Nagar,<br />Hubballi, Karnataka,<br />India 580029</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 shrink-0" />
                <span>namaste@aaharamhubli.com</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Opening Hours</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Monday - Sunday</p>
                  <p>Lunch: 11:30 AM - 3:30 PM</p>
                  <p>Dinner: 7:00 PM - 10:30 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Social & Links */}
          <div>
            <h4 className="font-serif text-xl font-bold mb-6">Follow Us</h4>
            <p className="text-primary-foreground/80 mb-6">
              Join our community and stay updated with our latest village specials.
            </p>
            <a 
              href="https://www.instagram.com/aaharam.hubli" 
              target="_blank" 
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            >
              <Instagram className="w-5 h-5" />
              <span>@aaharam.hubli</span>
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-primary-foreground/60 text-sm">
          <p>© {new Date().getFullYear()} Aaharam Restaurant. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
