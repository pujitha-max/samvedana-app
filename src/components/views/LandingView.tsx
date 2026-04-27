import React from 'react';
import { motion } from 'motion/react';
import { Shield, Sprout, HeartHandshake, Eye } from 'lucide-react';

export default function LandingView() {
  return (
    <div className="space-y-32 py-12">
      {/* Hero Section */}
      <section className="text-center space-y-10 pt-12 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.4em] text-emerald-400 font-bold">Resonating with Needs</span>
          <h1 className="text-6xl md:text-8xl font-serif italic text-white leading-tight">
            Nurturing <br /> 
            <span className="immersive-text-gradient">Human Spirit.</span>
          </h1>
        </motion.div>
        
        <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed font-light">
          Samvedana bridges the digital divide through verified Help Centers, transforming local needs into global acts of empathy.
        </p>
        <div className="flex justify-center gap-6 pt-4">
          <button className="immersive-btn immersive-gradient text-white shadow-[0_0_30px_rgba(16,185,129,0.2)]">
            Explore Causes
          </button>
          <button className="immersive-btn border border-white/10 hover:bg-white/5 text-white">
            Our Protocol
          </button>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="grid md:grid-cols-3 gap-8">
        {[
          { title: 'Trusted Bridge', desc: 'Every request is physically verified at local community hubs.', icon: Shield },
          { title: 'Transparent Help', desc: 'Real-time auditing of every rupee from donor to recipient.', icon: Eye },
          { title: 'Nature\'s Reward', desc: 'Grow your digital impact index from Bronze to Gold status.', icon: Sprout }
        ].map((pillar, i) => (
          <motion.div 
            key={pillar.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="immersive-card hover:bg-white/10 transition-all border-white/5"
          >
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-6 border border-white/10">
              <pillar.icon className="w-5 h-5 text-emerald-400" />
            </div>
            <h3 className="text-xl font-display font-bold text-white mb-2">{pillar.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-light">{pillar.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Featured Causes */}
      <section className="space-y-12">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-serif italic text-white">Live Requests</h2>
            <p className="text-sm text-gray-400">Cases awaiting your empathy.</p>
          </div>
          <button className="text-emerald-400 font-bold text-xs uppercase tracking-widest hover:underline">View Ledger</button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {[1, 2].map(i => (
            <div key={i} className="immersive-card group cursor-pointer hover:bg-white/10 transition-all flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-56 h-56 rounded-2xl overflow-hidden bg-white/5 shrink-0 border border-white/10 relative">
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
                <img 
                  src={`https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=400`} 
                  alt="Rural aid"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-60"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="text-[9px] font-black uppercase tracking-[0.2em] bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded border border-emerald-500/30">Verified Proof</span>
                </div>
              </div>
              <div className="flex flex-col justify-between py-2 flex-1">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-emerald-400 text-[10px] font-bold uppercase tracking-widest">Education Support</span>
                    <span className="w-1 h-1 bg-white/20 rounded-full" />
                    <span className="text-gray-500 text-[10px] uppercase font-bold tracking-tighter">Telangana Hub</span>
                  </div>
                  <h4 className="text-2xl font-display font-bold text-white mb-3">Books for Sasi Village School</h4>
                  <p className="text-gray-400 text-sm font-light line-clamp-2">Providing essential curriculum books and stationery for 42 first-generation learners.</p>
                </div>
                <div className="mt-6">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest mb-2">
                    <span className="text-emerald-400">₹8,400 Raised</span>
                    <span className="text-gray-500">Goal ₹15,000</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '56%' }}
                      className="h-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]" 
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Quote / Identity */}
      <section className="text-center py-20">
        <div className="max-w-3xl mx-auto space-y-8">
           <div className="w-px h-20 bg-gradient-to-b from-transparent via-emerald-500 to-transparent mx-auto opacity-30" />
           <p className="text-3xl font-serif italic text-white/90 leading-relaxed">
            "We believe that every life touched by empathy changes the trajectory of the universe."
           </p>
           <div className="h-px w-10 bg-white/10 mx-auto" />
           <p className="text-xs uppercase tracking-[0.5em] text-gray-500">Samvedana Mission Statement</p>
        </div>
      </section>
    </div>
  );
}
