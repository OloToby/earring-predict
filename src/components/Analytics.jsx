import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Globe, Share2 } from 'lucide-react';

const StatCard = ({ title, value, sub, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6"
    >
        <p className="text-slate-400 text-sm mb-1">{title}</p>
        <p className="text-3xl font-bold text-white mb-2">{value}</p>
        <p className="text-xs text-amber-400">{sub}</p>
    </motion.div>
);

export default function Analytics() {
    return (
        <div className="p-6 md:p-12 max-w-7xl mx-auto">
            <header className="mb-12">
                <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Audience Insights</h1>
                <p className="text-slate-400">Deep dive into your demographics and performance.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard title="Total Impressions" value="2.4M" sub="+14% this month" delay={0.1} />
                <StatCard title="Engagement Rate" value="8.6%" sub="+2.1% vs avg" delay={0.2} />
                <StatCard title="Predicted Streams" value="150k" sub="First Month Est." delay={0.3} />
                <StatCard title="TikTok Potency" value="Very High" sub="Top 5% of genre" delay={0.4} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 }}
                    className="col-span-2 bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6 min-h-[300px] flex flex-col"
                >
                    <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                        <TrendingUp size={18} className="text-amber-400" />
                        Growth Trajectory
                    </h3>
                    <div className="flex-1 flex items-end gap-2 px-4 pb-4">
                        {/* Fake bar chart */}
                        {[30, 45, 35, 60, 50, 75, 65, 90, 80, 100, 95, 110].map((h, i) => (
                            <div key={i} className="flex-1 bg-slate-800 rounded-t-sm relative group">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    transition={{ duration: 1, delay: i * 0.05 }}
                                    className="absolute bottom-0 w-full bg-gradient-to-t from-amber-600/50 to-yellow-500/50 group-hover:from-amber-500 group-hover:to-yellow-400 transition-colors rounded-t-sm"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between text-xs text-slate-500 px-2 pt-2 border-t border-white/5">
                        <span>Jan</span><span>Dec</span>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl p-6"
                >
                    <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
                        <Globe size={18} className="text-amber-400" />
                        Top Territories
                    </h3>
                    <div className="space-y-4">
                        {[
                            { country: "United States", pct: 45 },
                            { country: "France", pct: 15 },
                            { country: "Germany", pct: 12 },
                            { country: "United Kingdom", pct: 10 },
                        ].map((item, idx) => (
                            <div key={idx}>
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-300">{item.country}</span>
                                    <span className="text-slate-500">{item.pct}%</span>
                                </div>
                                <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${item.pct}%` }}
                                        transition={{ duration: 0.8, delay: 0.8 + idx * 0.1 }}
                                        className="h-full bg-amber-500 rounded-full"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
