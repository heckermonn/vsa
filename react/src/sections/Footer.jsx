import { WavePattern } from '../assets/patterns';
import { Instagram, Facebook, Disc as Discord, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-brand-dark text-white pt-24 pb-8 overflow-hidden">
      <div className="absolute top-0 left-0 w-full text-brand-light -translate-y-1">
        <WavePattern className="h-16 md:h-24 opacity-20" />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand Col */}
          <div className="text-center md:text-left">
            <a href="#" className="flex items-center justify-center md:justify-start gap-3 group mb-4">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md group-hover:shadow-playful-hover transition-all duration-300 border-2 border-brand-red overflow-hidden">
                <img src="/images/aevsa_logo.jpg" alt="AEVSA Logo" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
              </div>
              <span className="font-brand font-black text-2xl tracking-tight text-brand-gold group-hover:text-brand-red transition-colors duration-300">
                VSA Ottawa
              </span>
            </a>
            <p className="text-gray-400 max-w-sm mx-auto md:mx-0">
              Vietnamese Student Association at University of Ottawa & Carleton University. Celebrating culture and building community since 1999.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-left">
            <h4 className="font-bold text-lg mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#about" className="hover:text-brand-gold transition-colors">About Us</a></li>
              <li><a href="#team" className="hover:text-brand-gold transition-colors">Our Team</a></li>
              <li><a href="#events" className="hover:text-brand-gold transition-colors">Events</a></li>
              <li><a href="#gallery" className="hover:text-brand-gold transition-colors">Gallery</a></li>
            </ul>
          </div>

          {/* Socials & Contact */}
          <div className="text-center md:text-left">
            <h4 className="font-bold text-lg mb-4 text-white">Connect With Us</h4>
            <div className="flex justify-center md:justify-start space-x-4 mb-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-brand-red hover:-translate-y-1 transition-all duration-300">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-blue-600 hover:-translate-y-1 transition-all duration-300">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-indigo-500 hover:-translate-y-1 transition-all duration-300">
                <Discord size={20} />
              </a>
            </div>
            <a href="mailto:hello@uottawavsa.com" className="inline-flex items-center text-gray-400 hover:text-brand-gold transition-colors">
              <Mail size={16} className="mr-2" />
              hello@uottawavsa.com
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col items-center">
          <p className="text-sm text-gray-500 mb-2">
            © {new Date().getFullYear()} Vietnamese Student Association. All Rights Reserved.
          </p>
          <div className="flex items-center text-sm text-gray-600">
            Made with <span className="text-brand-red mx-1">❤️</span> in Ottawa
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;