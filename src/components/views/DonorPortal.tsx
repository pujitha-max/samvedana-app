import React from 'react';
import { motion } from 'motion/react';
import { Award, Heart, TrendingUp, History, User } from 'lucide-react';
import { UserProfile, DonorTier } from '../../types';

const MOCK_USER: UserProfile = {
  userId: '1',
  email: 'pujitha@sasi.ac.in',
  displayName: 'Pujitha Pandi',
  photoURL: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=150',
  role: 'donor',
  tier: 'Silver',
  totalDonated: 24500,
  createdAt: new Date().toISOString()
};

const TIER_CONFIG: Record<DonorTier, { icon: any, color: string, next: string }> = {
  Bronze: { icon: Award, color: 'text-orange-600', next: 'Gold reached at ₹10k' }, // Simple for demo
  Silver: { icon: Award, color: 'text-slate-400', next: 'Gold reached at ₹50k' },
  Gold: { icon: Award, color: 'text-yellow-500', next: 'Top Contributor' }
};

export default function DonorPortal() {
  const currentTier = MOCK_USER.tier || 'Bronze';
  const tierInfo = TIER_CONFIG[currentTier];

  return (
    <div className="space-y-12 pb-20 pt-8">
      {/* Profile & Stats */}
      <section className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-4 immersive-card flex flex-col items-center text-center space-y-6">
          <h3 className="text-xs uppercase tracking-[0.4em] text-gray-500">Identity Profile</h3>
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-emerald-500 via-teal-600 to-emerald-900 p-1 shadow-[0_0_40px_rgba(16,185,129,0.2)]">
            <div className="w-full h-full rounded-full bg-[#0A0D0C] p-2 flex items-center justify-center overflow-hidden">
               <img 
                src={MOCK_USER.photoURL} 
                alt="Profile" 
                className="w-full h-full rounded-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-serif italic text-white">{MOCK_USER.displayName}</h2>
            <p className="text-xs tracking-widest text-emerald-400/70 font-medium uppercase mt-1">{MOCK_USER.email}</p>
          </div>
          <div className={`px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-emerald-400 font-bold text-[10px] uppercase tracking-[0.2em]`}>
            {currentTier} Support Protocol
          </div>
          <div className="grid grid-cols-2 w-full gap-4 pt-6 border-t border-white/5">
            <div className="text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Impact Status</p>
              <p className="text-lg font-bold text-white">Verified</p>
            </div>
            <div className="text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest">Global Rank</p>
              <p className="text-lg font-bold text-white">#042</p>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-6 flex-1">
            <div className="immersive-card flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-emerald-500/5 blur-3xl" />
              <Heart className="w-10 h-10 text-emerald-500/40 group-hover:text-emerald-500 transition-colors" />
              <div>
                <div className="text-5xl font-serif italic text-emerald-400">₹{MOCK_USER.totalDonated?.toLocaleString()}</div>
                <div className="text-[10px] uppercase font-black text-gray-500 tracking-[0.3em] mt-2">Emotional Investment</div>
              </div>
            </div>
            <div className="immersive-card flex flex-col justify-between border-emerald-500/10">
              <TrendingUp className="w-10 h-10 text-white/20" />
              <div>
                <div className="text-xl font-display font-medium text-white leading-tight">{tierInfo.next}</div>
                <div className="text-[10px] uppercase font-black text-gray-500 tracking-[0.3em] mt-2">Evolution Target</div>
              </div>
            </div>
          </div>
          
          <div className="immersive-card flex-1 bg-gradient-to-br from-emerald-950/20 to-transparent">
            <h3 className="text-xs uppercase tracking-[0.4em] text-emerald-400 mb-6">Empathy Tier Roadmap</h3>
            <div className="space-y-6">
              {[
                { label: 'Gold Protocol', color: 'bg-yellow-500', width: '100%', opacity: 'opacity-100' },
                { label: 'Silver Protocol', color: 'bg-slate-300', width: '75%', opacity: 'opacity-60' },
                { label: 'Bronze Protocol', color: 'bg-orange-700', width: '45%', opacity: 'opacity-30' },
              ].map((tier, i) => (
                <div key={i} className={`flex items-center gap-6 ${tier.opacity}`}>
                  <div className={`w-2 h-2 rounded-full ${tier.color}`} />
                  <div className="flex-1">
                    <div className="flex justify-between text-[9px] uppercase font-bold tracking-widest text-gray-400 mb-1">
                      <span>{tier.label}</span>
                      <span>{tier.width}</span>
                    </div>
                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${tier.color}`} style={{ width: tier.width }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Ledger */}
      <section className="space-y-6">
        <div className="flex justify-between items-baseline">
          <h3 className="text-3xl font-serif italic text-white underline decoration-emerald-500/20 underline-offset-8">Transparency Ledger</h3>
          <span className="text-[10px] text-gray-500 uppercase tracking-widest">Real-time Activity</span>
        </div>
        
        <div className="immersive-card p-0 overflow-hidden border-white/5">
          <div className="divide-y divide-white/5">
            {[
              { cause: 'Rural School Books', amount: 5000, date: 'Oct 12', status: 'Audit Clear', ref: 'TXN-902' },
              { cause: 'Winter Clothing Drive', amount: 2000, date: 'Sep 28', status: 'Verified Distribution', ref: 'TXN-881' },
              { cause: 'Emergency Food Aid', amount: 1500, date: 'Sep 05', status: 'Archive Complete', ref: 'TXN-870' }
            ].map((donation, i) => (
              <div key={i} className="px-8 py-6 flex justify-between items-center hover:bg-white/5 transition-all">
                <div className="flex gap-6 items-center">
                  <div className="w-px h-10 bg-emerald-500/20" />
                  <div className="space-y-1">
                    <div className="text-lg font-display text-white">{donation.cause}</div>
                    <div className="text-[10px] text-gray-600 font-bold uppercase tracking-widest flex items-center gap-2">
                       {donation.date} <span className="w-1 h-1 bg-gray-800 rounded-full" /> REF: {donation.ref}
                    </div>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-2xl font-serif italic text-emerald-400">₹{donation.amount}</div>
                  <div className="text-[9px] uppercase font-black tracking-widest text-emerald-500 opacity-60">
                    {donation.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
