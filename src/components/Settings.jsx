import React from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Lock, HelpCircle, Save } from 'lucide-react';

const Section = ({ title, icon: Icon, children }) => (
    <section className="mb-8">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Icon size={18} className="text-slate-400" />
            {title}
        </h3>
        <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 space-y-4">
            {children}
        </div>
    </section>
);

export default function Settings() {
    return (
        <div className="p-6 md:p-12 max-w-4xl mx-auto">
            <header className="mb-12 flex justify-between items-center">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Settings</h1>
                    <p className="text-slate-400">Manage your profile and app preferences.</p>
                </div>
                <button className="bg-amber-600 hover:bg-amber-500 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors shadow-lg shadow-amber-900/20">
                    <Save size={18} /> Save Changes
                </button>
            </header>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Section title="Profile Information" icon={User}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Full Name</label>
                            <input type="text" defaultValue="Espoir ADOUWEKONOU" className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500 transition-colors" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                            <input type="email" defaultValue="espoir@earringmusicOption.com" className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500 transition-colors" />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-slate-400 mb-1">Bio</label>
                            <textarea defaultValue="Music Producer & Label Manager at EarringMusicOfficiel." className="w-full bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-amber-500 transition-colors h-24" />
                        </div>
                    </div>
                </Section>

                <Section title="Notifications" icon={Bell}>
                    <div className="space-y-3">
                        {['Weekly Viral Reports', 'Competitor Alerts', 'New Trends Detected'].map((label, idx) => (
                            <div key={idx} className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg transition-colors">
                                <span className="text-slate-300">{label}</span>
                                <div className="w-11 h-6 bg-amber-600 rounded-full relative cursor-pointer">
                                    <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section title="Integration Keys" icon={Lock}>
                    <div>
                        <label className="block text-sm font-medium text-slate-400 mb-1">Chartmetric API Key</label>
                        <div className="flex gap-2">
                            <input type="password" value="************************" readOnly className="flex-1 bg-slate-800 border border-white/10 rounded-lg px-4 py-2 text-slate-500 font-mono" />
                            <button className="px-3 py-2 border border-white/10 rounded-lg text-sm hover:bg-white/5 text-slate-300">Update</button>
                        </div>
                    </div>
                </Section>
            </motion.div>
        </div>
    );
}
