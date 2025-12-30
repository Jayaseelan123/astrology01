
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="pb-24">
      <section className="py-24 px-4 bg-black/30 text-center">
        <h1 className="text-5xl md:text-6xl font-serif gold-text mb-6">Connect With Us</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">Reach out for clarity, guidance, and spiritual alignment.</p>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Contact Details */}
          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif text-white mb-8">Get In Touch</h2>
              <div className="space-y-8">
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-amber-400">📞</div>
                  <div>
                    <h4 className="font-serif gold-text text-lg">Call Us</h4>
                    <p className="text-gray-300 text-lg">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-amber-400">📧</div>
                  <div>
                    <h4 className="font-serif gold-text text-lg">Email</h4>
                    <p className="text-gray-300 text-lg">astrology@celestialguidance.com</p>
                  </div>
                </div>
                <div className="flex items-start space-x-6">
                  <div className="w-12 h-12 glass-card rounded-full flex items-center justify-center text-amber-400">📍</div>
                  <div>
                    <h4 className="font-serif gold-text text-lg">Visit Us</h4>
                    <p className="text-gray-300 text-lg">123 Astral Way, Nebula City, Cosmic Sector 7</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-serif gold-text">Priority Booking</h3>
              <p className="text-gray-400">For urgent readings, connect with us directly on WhatsApp.</p>
              <a 
                href="https://wa.me/15551234567" 
                className="inline-flex items-center space-x-4 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full transition-all hover:scale-105"
              >
                <span className="text-2xl">💬</span>
                <span className="font-bold">Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-10 rounded-[3rem] space-y-8 border border-white/5">
            <h3 className="text-3xl font-serif gold-text">Request a Callback</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone Number</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400" placeholder="+1..." />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Birth Details (Optional)</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400" placeholder="Date, Time, Place of Birth" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-amber-400" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-4 rounded-xl transition-all">
                Submit Request
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <section className="h-[400px] w-full relative">
        <iframe 
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1422937950147!2d-73.98731968459391!3d40.75889497932681!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480293%3A0x51f9361860d8a5f9!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1625070000000!5m2!1sen!2sus"
          className="absolute inset-0 w-full h-full grayscale opacity-60 invert"
          loading="lazy"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
