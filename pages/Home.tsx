
import React from 'react';
import { Link } from 'react-router-dom';
import { ZODIAC_SIGNS, SERVICES, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden px-4">
        {/* Subtle Cosmic Glows */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/10 blur-[150px] rounded-full"></div>
        
        <div className="relative z-10 text-center max-w-5xl mx-auto space-y-10">
          <div className="inline-block px-6 py-2 rounded-full glass-card border-white/10 text-[#F3CF7A] text-xs uppercase tracking-[0.3em] mb-4">
            Trusted by 10,000+ Seekers Worldwide
          </div>
          <h1 className="text-6xl md:text-8xl font-bold leading-tight animate-float text-white text-glow">
            Your Destiny <br /> <span className="gold-text">Written In Stars</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-400 font-light max-w-2xl mx-auto leading-relaxed">
            Navigate your life's journey with clarity. Experience premium astrological consultations that bridge ancient wisdom and your future.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
            <Link to="/horoscope" className="bg-[#F3CF7A] hover:bg-[#e6c268] text-[#0d0221] px-12 py-5 rounded-full text-lg font-bold transition-all hover:scale-105 shadow-[0_0_30px_rgba(243,207,122,0.3)]">
              Daily Forecast
            </Link>
            <Link to="/contact" className="glass-card hover:bg-white/10 text-white px-12 py-5 rounded-full text-lg font-bold transition-all border-white/20">
              Personal Reading
            </Link>
          </div>
        </div>
      </section>

      {/* Astrology Benefits */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <span className="text-[#F3CF7A] uppercase tracking-[0.4em] text-xs block mb-4">Ancient Wisdom</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Cosmic Enlightenment</h2>
          <div className="w-20 h-[2px] gold-bg mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { title: "Divine Insight", icon: "✨", text: "Reveal hidden truths about your personality and karmic path." },
            { title: "Stellar Timing", icon: "🌌", text: "Maximize opportunities by aligning with planetary transits." },
            { title: "Soul Purpose", icon: "⚖️", text: "Gain clarity on your career, love life, and spiritual mission." }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-12 rounded-[2.5rem] text-center space-y-6 hover:translate-y-[-10px] transition-all group">
              <span className="text-6xl block group-hover:scale-110 transition-transform">{item.icon}</span>
              <h3 className="text-2xl font-serif text-white group-hover:text-[#F3CF7A] transition-colors">{item.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Zodiac Signs Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">The <span className="gold-text">Zodiac</span> Circle</h2>
          <p className="text-gray-400 max-w-md mx-auto">Explore your sun sign and uncover the daily cosmic influences on your life.</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {ZODIAC_SIGNS.map((sign) => (
            <Link to="/horoscope" key={sign.name} className="glass-card p-8 rounded-2xl text-center group transition-all border border-transparent hover:border-[#F3CF7A]/30">
              <span className="text-5xl block mb-4 group-hover:rotate-12 transition-transform">{sign.symbol}</span>
              <h4 className="font-serif gold-text text-lg mb-1">{sign.name}</h4>
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">{sign.date}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-white/[0.02] -skew-y-3 origin-right"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Celestial <span className="gold-text">Guidance</span></h2>
              <p className="text-gray-400 text-lg">Detailed spiritual services designed to navigate life's most complex challenges.</p>
            </div>
            <Link to="/services" className="text-[#F3CF7A] border-b border-[#F3CF7A]/30 pb-2 hover:border-[#F3CF7A] transition-all tracking-widest text-sm uppercase">
              Explore All Readings →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {SERVICES.slice(0, 3).map((service) => (
              <div key={service.id} className="glass-card p-10 rounded-[3rem] space-y-6 hover:bg-white/5 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-3xl">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif text-white">{service.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <h2 className="text-4xl font-serif text-white mb-6">Voices of <span className="gold-text">Transformation</span></h2>
          <p className="text-gray-400">Join thousands who have found their cosmic alignment.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="glass-card p-12 rounded-[2rem] relative border-white/5">
              <div className="text-4xl text-[#F3CF7A]/20 absolute top-8 right-8 font-serif">“</div>
              <p className="text-gray-300 italic mb-8 leading-relaxed">"{t.content}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full gold-bg flex items-center justify-center text-[#0d0221] font-bold text-xl">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-white text-lg">{t.name}</h4>
                  <p className="text-xs text-[#F3CF7A] uppercase tracking-[0.2em]">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto px-4 text-center">
        <div className="glass-card p-16 md:p-24 rounded-[4rem] space-y-10 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#F3CF7A]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <h2 className="text-4xl md:text-6xl font-serif text-white text-glow leading-tight">Begin Your Journey <br /> <span className="gold-text">Towards the Light</span></h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            The universe is speaking. Are you ready to listen? Connect with our master astrologer today.
          </p>
          <div className="pt-6">
            <Link to="/contact" className="bg-white text-[#0d0221] px-16 py-6 rounded-full text-xl font-bold hover:bg-[#F3CF7A] transition-all inline-block shadow-2xl">
              Schedule Your Session
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
