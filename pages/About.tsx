
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pb-24">
      {/* Header */}
      <section className="py-24 px-4 bg-black/30 text-center">
        <h1 className="text-5xl md:text-6xl font-serif gold-text mb-6">The Soul Behind the Stars</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">Bridging ancient Vedic wisdom with modern life guidance.</p>
      </section>

      {/* Story Section */}
      <section className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="rounded-3xl overflow-hidden glass-card p-4">
          <img 
            src="https://picsum.photos/id/64/800/1000" 
            alt="Lead Astrologer" 
            className="rounded-2xl w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl font-serif text-white">Master Astrologer <span className="gold-text">Dr. K. Sharma</span></h2>
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
            <p>
              With over 25 years of experience in Vedic Astrology, Numerology, and Vastu Shastra, Dr. Sharma 
              has guided thousands of individuals across the globe to find their true calling.
            </p>
            <p>
              Raised in a lineage of spiritual practitioners, the cosmic arts are more than a profession—they 
              are a sacred inheritance. Dr. Sharma combines scientific calculation with intuitive wisdom to 
              provide insights that are both practical and profound.
            </p>
            <p>
              Whether you are facing crossroads in your career, searching for your soulmate, or seeking 
              financial stability, our mission is to illuminate the path ahead.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-4 pt-4">
            <div className="text-center p-4 glass-card rounded-xl">
              <span className="block text-3xl font-serif gold-text">25+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Years Exp</span>
            </div>
            <div className="text-center p-4 glass-card rounded-xl">
              <span className="block text-3xl font-serif gold-text">10k+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Clients</span>
            </div>
            <div className="text-center p-4 glass-card rounded-xl">
              <span className="block text-3xl font-serif gold-text">15+</span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">Countries</span>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-7xl mx-auto px-4 py-24 border-t border-white/10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-serif gold-text mb-4">Our Cosmic Philosophy</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Integrity", desc: "Honest readings that empower you with truth, not just comfort." },
            { title: "Compassion", desc: "Every consultation is handled with deep empathy and privacy." },
            { title: "Holistic", desc: "We look at the whole person—mind, body, and cosmic spirit." },
            { title: "Universal", desc: "Ancient wisdom adapted for the challenges of the modern age." }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl text-center space-y-4">
              <h3 className="text-xl font-serif text-amber-400">{item.title}</h3>
              <p className="text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
