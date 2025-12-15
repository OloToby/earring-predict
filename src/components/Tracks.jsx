import React from 'react';
import { motion } from 'framer-motion';
import { Play, MoreVertical, CheckCircle2, AlertCircle, Clock } from 'lucide-react';

const tracks = [
    { id: 1, title: "Summer Echoes", artist: "Lina Wave", status: "Ready", risk: "Low", date: "2026-06-24", img: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200&auto=format&fit=crop" },
    { id: 2, title: "Neon Heart", artist: "Lina Wave", status: "Processing", risk: "Medium", date: "TBD", img: "https://images.unsplash.com/photo-1621360841012-9a68fabbc160?q=80&w=200&auto=format&fit=crop" },
    { id: 3, title: "Nightcall Vibe", artist: "Unknown", status: "Draft", risk: "High", date: "TBD", img: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=200&auto=format&fit=crop" },
    { id: 4, title: "Cyber Sunset", artist: "Lina Wave", status: "Ready", risk: "Low", date: "2026-08-15", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=200&auto=format&fit=crop" },
];

export default function Tracks() {
    return (
        <div className="p-6 md:p-12 max-w-7xl mx-auto">
            <header className="mb-12">
                <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">Your Tracks</h1>
                <p className="text-slate-400">Manage your discography and analyze potential.</p>
            </header>

            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-white/5 grid grid-cols-12 gap-4 text-sm font-semibold text-slate-400 uppercase tracking-wider">
                    <div className="col-span-5">Track Info</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Risk Analysis</div>
                    <div className="col-span-2">Release Date</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                <div className="divide-y divide-white/5">
                    {tracks.map((track, idx) => (
                        <motion.div
                            key={track.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="p-4 grid grid-cols-12 gap-4 items-center group hover:bg-white/5 transition-colors"
                        >
                            <div className="col-span-5 flex items-center gap-4">
                                <div className="relative w-12 h-12 rounded-lg overflow-hidden group/img">
                                    <img src={track.img} alt={track.title} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity cursor-pointer">
                                        <Play size={16} className="fill-white text-white" />
                                    </div>
                                </div>
                                <div>
                                    <p className="font-semibold text-white">{track.title}</p>
                                    <p className="text-xs text-slate-500">{track.artist}</p>
                                </div>
                            </div>

                            <div className="col-span-2">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${track.status === 'Ready' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                        track.status === 'Processing' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                            'bg-slate-500/10 text-slate-400 border-slate-500/20'
                                    }`}>
                                    {track.status === 'Ready' && <CheckCircle2 size={12} />}
                                    {track.status === 'Processing' && <Clock size={12} />}
                                    {track.status}
                                </span>
                            </div>

                            <div className="col-span-2">
                                <span className={`inline-flex items-center gap-1 text-sm ${track.risk === 'Low' ? 'text-emerald-400' :
                                        track.risk === 'Medium' ? 'text-amber-400' :
                                            'text-red-400'
                                    }`}>
                                    {track.risk}
                                </span>
                            </div>

                            <div className="col-span-2 text-slate-300 text-sm font-mono">
                                {track.date}
                            </div>

                            <div className="col-span-1 flex justify-end">
                                <button className="p-2 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                                    <MoreVertical size={18} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
