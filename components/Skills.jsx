'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { Code2, Database, BrainCircuit, Wrench, Sparkles, Globe } from 'lucide-react';

const Skills = () => {
    const categories = [
        { name: 'Web Dev', key: 'webDevelopment', icon: <Globe className="text-pink-400" /> },
        { name: 'Analysis & Viz', key: 'analysis', icon: <Code2 className="text-blue-400" /> },
        { name: 'Databases', key: 'database', icon: <Database className="text-green-400" /> },
        { name: 'AI & ML', key: 'machineLearning', icon: <BrainCircuit className="text-purple-400" /> },
        { name: 'Tools', key: 'tools', icon: <Wrench className="text-orange-400" /> },
        { name: 'Soft Skills', key: 'softSkills', icon: <Sparkles className="text-yellow-400" /> },
    ];

    return (
        <section id="skills" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        Technical <span className="text-gradient">Arsenal</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        A comprehensive set of tools and technologies I use to turn data into insights.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat.key}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 rounded-3xl bg-slate-800/30 border border-slate-700/50 hover:bg-slate-800/50 transition-all group"
                        >
                            <div className="flex items-center gap-4 mb-8">
                                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                    {cat.icon}
                                </div>
                                <h3 className="text-xl font-bold text-white">{cat.name}</h3>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {portfolioData.skills[cat.key].map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm text-slate-300 group-hover:text-white group-hover:border-primary/30 transition-all font-medium"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
