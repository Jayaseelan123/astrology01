
import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pb-32">
      <section className="py-32 px-4 relative text-center">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm -z-10"></div>
        <h1 className="text-5xl md:text-7xl font-serif gold-text mb-6 text-glow">Sacred Services</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">Ancient methods adapted for the modern seeker. Unlock your cosmic potential.</p>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map((service) => (
            <div key={service.id} className="glass-card p-12 rounded-[3rem] flex flex-col justify-between hover:translate-y-[-10px] transition-all group border-white/5">
              <div>
                <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center text-5xl mb-8 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-serif text-white mb-6 group-hover:text-[#F3CF7A] transition-colors">{service.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">{service.details}</p>
              </div>
              <Link to="/contact" className="inline-block w-full text-center py-5 border-2 border-[#F3CF7A]/30 text-[#F3CF7A] rounded-2xl hover:bg-[#F3CF7A] hover:text-[#0d0221] hover:border-[#F3CF7A] font-bold transition-all uppercase tracking-widest text-sm">
                Enquire Now
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="max-w-7xl mx-auto px-4 py-32 bg-white/[0.02] rounded-[4rem] border border-white/5">
        <div className="text-center mb-20">
          <span className="text-[#F3CF7A] uppercase tracking-[0.4em] text-xs block mb-4">Path to Clarity</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">How We Guide You</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-16">
          {[
            { step: "01", title: "Intention", desc: "Submit your birth details and specific questions." },
            { step: "02", title: "The Reading", desc: "Our masters perform deep planetary analysis." },
            { step: "03", title: "Revelation", desc: "A live deep-dive session to explain your chart." },
            { step: "04", title: "Alignment", desc: "Practical remedies to harmonize your future." }
          ].map((item, idx) => (
            <div key={idx} className="text-center space-y-6 group">
              <span className="text-7xl font-serif text-white/5 block group-hover:text-[#F3CF7A]/10 transition-colors">{item.step}</span>
              <h4 className="text-xl font-serif text-[#F3CF7A] tracking-widest">{item.title}</h4>
              <p className="text-gray-400 font-light text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;
