import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BarChart3,
    Disc,
    LayoutDashboard,
    Settings,
    User,
    Play,
    Zap,
    TrendingUp,
    Calendar,
    AlertTriangle,
    Music,
    ChevronRight
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import Tracks from './Tracks';
import Analytics from './Analytics';
import SettingsPage from './Settings';

// Helper for tailwind class merging
function cn(...inputs) {
    return twMerge(clsx(inputs));
}

// ---- Components ----

const Sidebar = ({ activeTab, setActiveTab }) => (
    <motion.div
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed left-0 top-0 h-full w-20 md:w-64 bg-slate-950/40 backdrop-blur-xl border-r border-white/5 z-50 flex flex-col items-center md:items-start py-8"
    >
        <div className="px-6 mb-12 flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-300 to-yellow-600 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                <Disc size={18} className="text-white animate-spin-slow" />
            </div>
            <span className="hidden md:block font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-yellow-600">
                Earring Predict
            </span>
        </div>

        <nav className="flex-1 w-full px-4 space-y-2">
            {[
                { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
                { id: 'tracks', icon: Music, label: 'Tracks' },
                { id: 'analytics', icon: BarChart3, label: 'Analytics' },
                { id: 'settings', icon: Settings, label: 'Settings' },
            ].map((item) => (
                <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                        "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
                        activeTab === item.id
                            ? "bg-amber-500/10 border border-amber-500/20 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.1)]"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                    )}
                >
                    <item.icon size={20} className={activeTab === item.id ? "text-amber-400" : "group-hover:text-amber-200 transition-colors"} />
                    <span className="hidden md:block font-medium text-sm">{item.label}</span>
                    {activeTab === item.id && (
                        <motion.div layoutId="activeNav" className="absolute left-0 w-1 h-8 bg-amber-500 rounded-r-full hidden md:block" />
                    )}
                </button>
            ))}
        </nav>

        <div className="px-4 w-full mt-auto">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 border border-white/5 group cursor-pointer hover:border-white/10 transition-all">
                <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                    alt="User"
                    className="w-10 h-10 rounded-full bg-slate-800 ring-2 ring-amber-500/20"
                />
                <div className="hidden md:block overflow-hidden">
                    <p className="text-sm font-semibold text-white truncate group-hover:text-amber-400 transition-colors">Espoir ADOUWEKONOU</p>
                    <p className="text-xs text-slate-500 truncate">Pro Account</p>
                </div>
            </div>
        </div>
    </motion.div>
);

const KPICard = ({ title, value, label, trend, icon: Icon, delay }) => (
    <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay, duration: 0.5 }}
        className="relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 p-6 group hover:bg-white/10 transition-colors"
    >
        <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
            <Icon size={40} className="text-amber-400" />
        </div>

        <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
        <div className="flex items-end gap-2 mb-2">
            <span className="text-3xl font-bold bg-gradient-to-r from-white to-amber-100 bg-clip-text text-transparent">
                {value}
            </span>
            {trend && (
                <span className="text-xs font-semibold text-emerald-400 mb-1.5 flex items-center">
                    <TrendingUp size={10} className="mr-0.5" /> {trend}
                </span>
            )}
        </div>
        <p className="text-xs text-slate-500">{label}</p>

        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500/0 via-amber-500/50 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
    </motion.div>
);

const Waveform = () => {
    return (
        <div className="h-24 flex items-center justify-center gap-[2px] w-full overflow-hidden mask-gradient-x">
            {Array.from({ length: 60 }).map((_, i) => (
                <motion.div
                    key={i}
                    className={cn(
                        "w-1.5 rounded-full",
                        i > 25 && i < 35 ? "bg-amber-400 shadow-[0_0_15px_rgba(251,191,36,0.5)]" : "bg-amber-900/30"
                    )}
                    animate={{
                        height: [
                            Math.random() * 20 + 10,
                            Math.random() * 50 + 20,
                            Math.random() * 20 + 10
                        ]
                    }}
                    transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        repeatType: "reverse",
                        delay: i * 0.02,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Label for Viral Hook */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 -mt-6 bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 rounded text-[10px] text-amber-300 font-mono uppercase tracking-wider"
            >
                Viral Hook (+88%)
            </motion.div>
        </div>
    );
};

const SimulationModule = () => {
    const [selectedMonth, setSelectedMonth] = useState('Jun');
    const months = ['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'];

    const getDataForMonth = (m) => {
        switch (m) {
            case 'May': return { risk: 'High', score: 45, reason: 'Major Competitor Release' };
            case 'Jun': return { risk: 'Low', score: 92, reason: 'Optimal Window' };
            case 'Jul': return { risk: 'Medium', score: 68, reason: 'Festival Saturation' };
            default: return { risk: 'Medium', score: 60, reason: 'Standard Competition' };
        }
    };

    const data = getDataForMonth(selectedMonth);

    return (
        <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                <Calendar size={18} className="text-amber-400" />
                Release Simulation
            </h3>

            <div className="flex gap-2 max-w-full overflow-x-auto pb-4 scrollbar-hide">
                {months.map((m) => (
                    <button
                        key={m}
                        onClick={() => setSelectedMonth(m)}
                        className={cn(
                            "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 min-w-[60px]",
                            selectedMonth === m
                                ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-white shadow-[0_0_15px_rgba(245,158,11,0.4)]"
                                : "bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white"
                        )}
                    >
                        {m}
                    </button>
                ))}
            </div>

            <div className="mt-6 flex flex-col md:flex-row gap-6">
                <motion.div
                    key={selectedMonth}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex-1 bg-slate-900/50 rounded-xl p-4 border border-white/5"
                >
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-slate-400 text-sm">Predicted Impact</span>
                        <span className={cn(
                            "px-2 py-0.5 rounded text-xs font-bold uppercase",
                            data.risk === 'Low' ? 'bg-emerald-500/20 text-emerald-400' :
                                data.risk === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'
                        )}>
                            {data.risk} Risk
                        </span>
                    </div>

                    <div className="relative h-2 bg-slate-800 rounded-full overflow-hidden mb-2">
                        <motion.div
                            className={cn("h-full rounded-full", data.risk === 'Low' ? 'bg-emerald-500' : 'bg-amber-500')}
                            initial={{ width: 0 }}
                            animate={{ width: `${data.score}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                        />
                    </div>
                    <p className="text-xs text-slate-500">{data.reason}</p>
                </motion.div>

                <div className="flex-1 flex flex-col justify-center">
                    <p className="text-sm text-slate-300 mb-2">Projected Revenue (Day 1)</p>
                    <p className="text-2xl font-bold font-mono tracking-tight">$ {(data.score * 123.45).toFixed(2)}</p>
                </div>
            </div>
        </div>
    );
};

const DashboardContent = () => (
    <>
        {/* Header / Hero */}
        <header className="flex flex-col md:flex-row justify-between items-end md:items-center gap-6 mb-12">
            <div>
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 mb-2"
                >
                    <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]" />
                    <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Live Analysis</span>
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tighter"
                >
                    Summer <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-yellow-500">Echoes</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-slate-400"
                >
                    Lina Wave • Synth Pop
                </motion.p>
            </div>

            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="relative group cursor-pointer"
            >
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-full blur group-hover:blur-md transition-all duration-300 opacity-70" />
                <div className="relative w-16 h-16 bg-slate-950 rounded-full flex items-center justify-center border border-white/10 group-hover:scale-105 transition-transform duration-300">
                    <Play className="fill-white text-white translate-x-1" size={24} />
                </div>
            </motion.div>
        </header>

        {/* Deep Audio Analysis Section */}
        <section className="mb-12">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-white font-semibold flex items-center gap-2">
                    <Zap size={18} className="text-amber-400" />
                    Deep Audio Signature
                </h2>
                <span className="text-xs text-slate-500 font-mono">24bit / 48kHz</span>
            </div>

            <motion.div
                initial={{ opacity: 0, scaleY: 0.9 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ delay: 0.4 }}
                className="h-32 bg-slate-900/40 backdrop-blur-sm rounded-2xl border border-white/5 flex items-center px-8 relative"
            >
                <Waveform />
            </motion.div>
        </section>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
                { title: "Viral Score", value: "88%", label: "Very High Potential", trend: "+12%", icon: TrendingUp },
                { title: "Playlist Fit", value: "72%", label: "Editorial Curators", trend: "+5%", icon: Music },
                { title: "Seasonality", value: "95%", label: "Perfect Window", trend: "Peak", icon: Calendar },
                { title: "Risk Level", value: "Low", label: "Clear Schedule", icon: AlertTriangle },
            ].map((kpi, idx) => (
                <KPICard key={idx} {...kpi} delay={0.5 + idx * 0.1} />
            ))}
        </div>

        {/* Bottom Section: Simulation & Album Art */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="col-span-1 lg:col-span-2"
            >
                <SimulationModule />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9 }}
                className="col-span-1 relative group"
            >
                <div className="absolute -inset-0.5 bg-gradient-to-tr from-amber-400 to-yellow-600 opacity-30 rounded-2xl blur group-hover:opacity-60 transition-opacity duration-500" />
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=800&auto=format&fit=crop"
                        alt="Album Cover"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent">
                        <p className="text-white font-bold text-lg">Neon Dreams Vol. 2</p>
                        <p className="text-slate-300 text-sm">Release Candidate</p>
                    </div>
                </div>
            </motion.div>
        </div>
    </>
)

export default function Dashboard() {
    const [activeTab, setActiveTab] = useState('dashboard');

    return (
        <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-amber-500/30">
            <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

            <main className="md:pl-64 min-h-screen relative z-10 transition-all duration-500">
                {/* Dynamic Background Video */}
                <div className="absolute top-0 left-0 w-full h-[600px] z-0 overflow-hidden pointer-events-none">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-950/80 to-slate-950 h-full w-full z-10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-transparent to-slate-950 z-10" />
                    {/* Fallback to image if video fails or acts up, but trying video first */}
                    <video
                        autoPlay
                        muted
                        loop
                        playsInline
                        className="w-full h-full object-cover opacity-40 mix-blend-screen"
                        src="https://assets.mixkit.co/videos/preview/mixkit-abstract-technology-network-lines-2849-large.mp4"
                    />
                </div>

                <div className="relative z-20 pb-12">
                    <AnimatePresence mode="wait">
                        {activeTab === 'dashboard' && (
                            <motion.div
                                key="dashboard"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                                className="p-6 md:p-12 max-w-7xl mx-auto"
                            >
                                <DashboardContent />
                            </motion.div>
                        )}
                        {activeTab === 'tracks' && (
                            <motion.div
                                key="tracks"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Tracks />
                            </motion.div>
                        )}
                        {activeTab === 'analytics' && (
                            <motion.div
                                key="analytics"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Analytics />
                            </motion.div>
                        )}
                        {activeTab === 'settings' && (
                            <motion.div
                                key="settings"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <SettingsPage />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
}
