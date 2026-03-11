'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden">
            {/* Background blobs for aesthetics */}
            <div className="absolute top-1/4 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-secondary/20 rounded-full blur-[120px] animate-pulse delay-700" />

            <div className="max-w-4xl w-full text-center z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full glass-morphism text-xs font-bold uppercase tracking-widest text-secondary mb-6 italic">
                        Available for new opportunities
                    </span>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight">
                        Hi, I&apos;m <span className="text-gradient">{portfolioData.name.split(' ')[0]}</span>
                    </h1>
                    <h2 className="text-xl md:text-3xl text-slate-400 font-medium mb-8">
                        {portfolioData.roles.join(' • ')}
                    </h2>
                    <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-12 leading-relaxed">
                        {portfolioData.summary.substring(0, 160)}...
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-8 py-4 rounded-full bg-primary text-white font-bold flex items-center justify-center gap-2 group transition-all"
                        >
                            View My Work
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-8 py-4 rounded-full glass-morphism text-white font-bold flex items-center justify-center gap-2 transition-all hover:bg-white/10"
                        >
                            Contact Me
                        </motion.a>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-slate-500 rounded-full flex justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1.5 h-1.5 bg-slate-400 rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
