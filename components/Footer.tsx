
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/60 border-t border-white/5 pt-24 pb-12 px-4 backdrop-blur-md">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16">
        <div className="col-span-1 md:col-span-2 space-y-8">
          <Link to="/" className="flex items-center space-x-3">
            <span className="text-4xl">✨</span>
            <span className="text-2xl font-serif gold-text tracking-[0.2em] uppercase">Celestial Guidance</span>
          </Link>
          <p className="text-gray-500 max-w-md leading-relaxed font-light">
            Illuminating the human experience through the timeless wisdom of the cosmos. Our mission is to provide 
            empowerment, clarity, and peace to every seeker on their spiritual journey.
          </p>
          <div className="flex space-x-6">
            {['FB', 'IG', 'TW', 'YT'].map(social => (
              <a key={social} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-xs text-gray-500 hover:border-[#F3CF7A] hover:text-[#F3CF7A] transition-all">
                {social}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-serif text-white uppercase tracking-[0.3em] mb-8">Navigation</h4>
          <ul className="space-y-4 text-gray-500 text-sm">
            <li><Link to="/about" className="hover:text-[#F3CF7A] transition-colors">Our Heritage</Link></li>
            <li><Link to="/services" className="hover:text-[#F3CF7A] transition-colors">Services</Link></li>
            <li><Link to="/horoscope" className="hover:text-[#F3CF7A] transition-colors">Daily Forecast</Link></li>
            <li><Link to="/contact" className="hover:text-[#F3CF7A] transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-serif text-white uppercase tracking-[0.3em] mb-8">Sanctuary</h4>
          <ul className="space-y-4 text-gray-500 text-sm font-light">
            <li className="flex items-center space-x-2">
              <span className="text-[#F3CF7A]">📍</span>
              <span>123 Astral Way, Nebula City</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-[#F3CF7A]">📞</span>
              <span>+1 (555) 123-4567</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="text-[#F3CF7A]">📧</span>
              <span>hello@celestial.com</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-600 text-[10px] uppercase tracking-[0.2em]">
        <p>&copy; {new Date().getFullYear()} Celestial Guidance Astrology. All rights reserved.</p>
        <div className="flex space-x-8">
          <a href="#" className="hover:text-gray-400">Privacy Policy</a>
          <a href="#" className="hover:text-gray-400">Terms of Cosmic Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
