
import React, { useState } from 'react';
import { ZODIAC_SIGNS } from '../constants';
import { getDailyHoroscope } from '../services/gemini';

const Horoscope: React.FC = () => {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [reading, setReading] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSignSelect = async (sign: string) => {
    setSelectedSign(sign);
    setIsLoading(true);
    setReading(null);
    
    const result = await getDailyHoroscope(sign);
    setReading(result);
    setIsLoading(false);
  };

  return (
    <div className="pb-32">
      <section className="py-32 px-4 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm -z-10"></div>
        <h1 className="text-5xl md:text-7xl font-serif gold-text mb-6 text-glow">Cosmic Forecast</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light">Your daily alignment with the celestial cycles, powered by stellar intelligence.</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Sign Picker */}
          <div className="lg:col-span-4 space-y-8">
            <h2 className="text-2xl font-serif text-white tracking-[0.2em] uppercase text-center lg:text-left">Select Your Sign</h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-4">
              {ZODIAC_SIGNS.map((sign) => (
                <button
                  key={sign.name}
                  onClick={() => handleSignSelect(sign.name)}
                  className={`p-6 rounded-2xl border transition-all flex flex-col items-center justify-center group ${
                    selectedSign === sign.name 
                    ? 'border-[#F3CF7A] bg-[#F3CF7A]/10 scale-105' 
                    : 'border-white/5 glass-card hover:border-[#F3CF7A]/40'
                  }`}
                >
                  <span className="text-3xl block mb-2 group-hover:scale-110 transition-transform">{sign.symbol}</span>
                  <span className={`text-[10px] uppercase tracking-widest transition-colors ${
                    selectedSign === sign.name ? 'text-[#F3CF7A]' : 'text-gray-500 group-hover:text-gray-300'
                  }`}>{sign.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Reading Area */}
          <div className="lg:col-span-8">
            {!selectedSign ? (
              <div className="h-full glass-card rounded-[3rem] flex flex-col items-center justify-center p-16 text-center min-h-[500px] border-white/5">
                <div className="w-24 h-24 rounded-full border-2 border-[#F3CF7A]/20 flex items-center justify-center mb-8">
                   <span className="text-5xl animate-pulse">✨</span>
                </div>
                <h3 className="text-3xl font-serif text-white mb-4">Awaiting the Stars</h3>
                <p className="text-gray-400 max-w-sm">Choose your zodiac sign from the left to reveal your personalized daily spiritual guidance.</p>
              </div>
            ) : (
              <div className="glass-card rounded-[3rem] p-10 md:p-16 min-h-[500px] relative overflow-hidden border-white/10">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                  <div className="flex items-center space-x-6">
                    <span className="text-7xl text-[#F3CF7A] animate-float">{ZODIAC_SIGNS.find(s => s.name === selectedSign)?.symbol}</span>
                    <div>
                      <h2 className="text-4xl font-serif text-white mb-1">{selectedSign}</h2>
                      <p className="text-[#F3CF7A] text-xs uppercase tracking-[0.3em]">Daily Revelation</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-500 text-sm">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                    <div className="w-full h-px bg-white/10 mt-2"></div>
                  </div>
                </div>

                {isLoading ? (
                  <div className="flex flex-col items-center justify-center space-y-8 py-32">
                    <div className="relative">
                      <div className="w-24 h-24 border-b-2 border-[#F3CF7A] rounded-full animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center text-2xl">⭐</div>
                    </div>
                    <p className="text-[#F3CF7A] font-serif tracking-widest animate-pulse">Channeling cosmic energy...</p>
                  </div>
                ) : (
                  <div className="prose prose-invert prose-lg max-w-none text-gray-300 leading-relaxed whitespace-pre-wrap animate-fade-in font-light">
                    {reading}
                  </div>
                )}
                
                {/* Decorative background glow */}
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#F3CF7A]/5 blur-[100px] rounded-full -z-10"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Horoscope;
