import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Camera, FileText, Upload, CheckCircle, Search, HelpCircle, Shield } from 'lucide-react';

export default function AdminPortal() {
  const [step, setStep] = useState(1);

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20 pt-8">
      {/* Admin Identity */}
      <section className="immersive-card nature-gradient border-none p-8 relative overflow-hidden group">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/5 blur-[100px] rounded-full group-hover:bg-white/10 transition-all duration-1000" />
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-20 h-20 rounded-full bg-black/40 border border-white/20 flex items-center justify-center text-3xl font-serif italic text-white shadow-2xl">
            S
          </div>
          <div>
            <h2 className="text-4xl font-serif italic text-white tracking-wide">Sasi Help Center</h2>
            <div className="flex items-center gap-2 mt-2 opacity-70">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-[10px] uppercase font-black tracking-[0.3em] text-emerald-100">Portal Operational • Admin Saritha</p>
            </div>
          </div>
        </div>
      </section>

      {/* Case Registration Form */}
      <section className="space-y-8">
        <div className="flex justify-between items-end px-2">
          <div>
            <h3 className="text-3xl font-serif italic text-white">Capture Resonance</h3>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500 mt-1">Register verified community needs</p>
          </div>
          <div className="flex gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className={`h-1 w-8 rounded-full transition-all duration-500 ${step >= i ? 'bg-emerald-500' : 'bg-white/10'}`} />
            ))}
          </div>
        </div>

        <div className="immersive-card p-10">
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] ml-2">Human Context</label>
                <input 
                  type="text" 
                  placeholder="Full name of person in need" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 outline-none focus:border-emerald-500/50 transition-colors" 
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] ml-2">Necessity Sphere</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white outline-none focus:border-emerald-500/50 appearance-none">
                    <option className="bg-bg-dark">Education Evolution</option>
                    <option className="bg-bg-dark">Nutritional Support</option>
                    <option className="bg-bg-dark">Shelter Security</option>
                    <option className="bg-bg-dark">Clothing Comfort</option>
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-[0.4em] ml-2">Resource Target</label>
                  <input type="number" placeholder="Target Amount (₹)" className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-gray-600 outline-none focus:border-emerald-500/50" />
                </div>
              </div>
              <button 
                onClick={() => setStep(2)}
                className="w-full immersive-btn immersive-gradient text-white shadow-xl shadow-emerald-900/20 py-4"
              >
                Continue: Proof Protocol
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white/5 rounded-3xl p-10 flex flex-col items-center group cursor-pointer border border-white/10 hover:bg-white/10 transition-all border-dashed">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Camera className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div className="text-sm font-bold text-white tracking-widest uppercase">Visual Evidence</div>
                  <p className="text-[10px] text-gray-500 mt-2 text-center uppercase tracking-tighter">Capture direct proof of need</p>
                </div>
                <div className="bg-white/5 rounded-3xl p-10 flex flex-col items-center group cursor-pointer border border-white/10 hover:bg-white/10 transition-all border-dashed">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <FileText className="w-8 h-8 text-emerald-400" />
                  </div>
                  <div className="text-sm font-bold text-white tracking-widest uppercase">Registry Docs</div>
                  <p className="text-[10px] text-gray-500 mt-2 text-center uppercase tracking-tighter">Official IDs or Certificates</p>
                </div>
              </div>
              
              <div className="bg-emerald-950/20 border border-emerald-900/30 p-6 rounded-2xl flex items-start gap-4">
                <div className="w-8 h-8 bg-emerald-500/10 rounded-full flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-emerald-400" />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed font-light">
                  <b className="text-emerald-400 font-bold uppercase tracking-widest mr-2">Trust Integrity:</b> 
                  High-quality proofs ensure 100% transparency on the Samvedana Ledger. Your audit score depends on valid documentation.
                </p>
              </div>

              <div className="flex gap-6">
                <button onClick={() => setStep(1)} className="flex-1 immersive-btn border border-white/10 text-gray-500 hover:text-white transition-colors">Abort</button>
                <button onClick={() => setStep(3)} className="flex-[2] immersive-btn immersive-gradient text-white py-4 shadow-lg">Finalize Verification</button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16 space-y-8">
              <div className="w-24 h-24 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto relative cursor-pointer group">
                <div className="absolute inset-0 bg-emerald-500/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <CheckCircle className="w-12 h-12 text-emerald-400 relative z-10" />
              </div>
              <div className="space-y-3">
                <h4 className="text-4xl font-serif italic text-white">Immutable Record</h4>
                <p className="text-gray-500 text-sm max-w-sm mx-auto font-light leading-relaxed">
                  You are about to anchor this request to the Samvedana Transparency Network.
                </p>
              </div>
              <button 
                onClick={() => setStep(1)}
                className="immersive-btn immersive-gradient text-white px-12 py-4 shadow-2xl"
              >
                Publish to Network
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Case Management */}
      <section className="space-y-8 pb-12">
        <div className="flex justify-between items-baseline px-2">
          <h3 className="text-3xl font-serif italic text-white underline decoration-emerald-500/20 underline-offset-8">Active Cases</h3>
          <div className="flex items-center gap-2">
             <div className="w-px h-6 bg-white/10 mx-4 hidden md:block" />
             <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Global Sync Status: Live</div>
          </div>
        </div>
        
        <div className="grid gap-4">
          {[
            { name: 'Rajeshwari Devi', type: 'Medical Resonance', ref: 'SV-221A', progress: '85%' },
            { name: 'Village School Project', type: 'Intellectual Growth', ref: 'SV-440B', progress: '12%' },
          ].map((caseItem, i) => (
            <div key={i} className="immersive-card flex flex-col md:flex-row justify-between items-center gap-6 group hover:bg-white/10 transition-all cursor-pointer">
              <div className="flex gap-6 items-center flex-1">
                <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xs font-black text-emerald-500">
                  {caseItem.ref.split('-')[1]}
                </div>
                <div>
                  <div className="text-xl font-display font-medium text-white">{caseItem.name}</div>
                  <div className="text-[10px] text-gray-600 font-bold uppercase tracking-[0.2em] mt-1">
                    {caseItem.type} <span className="mx-2 opacity-30">•</span> {caseItem.ref}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-8 w-full md:w-auto">
                <div className="flex-1 md:w-32 text-right">
                   <div className="text-xs font-serif italic text-emerald-400 mb-1">{caseItem.progress} Funded</div>
                   <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500/50" style={{ width: caseItem.progress }} />
                   </div>
                </div>
                <div className="flex gap-4">
                  <button className="text-[9px] uppercase font-black tracking-widest text-emerald-400 hover:text-white transition-colors">
                    Update
                  </button>
                  <button className="text-[9px] uppercase font-black tracking-widest text-gray-700 hover:text-red-500 transition-colors">
                    Archive
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
