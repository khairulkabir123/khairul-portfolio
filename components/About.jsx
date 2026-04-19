'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { GraduationCap, Award, BookOpen } from 'lucide-react';

const About = () => {
    return (
        <section id="about" className="py-24 px-6 relative">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row gap-16 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1"
                    >
                        <h2 className="text-4xl font-bold mb-8">
                            About <span className="text-gradient">Me</span>
                        </h2>
                        <p className="text-lg text-slate-300 leading-relaxed mb-8">
                            {portfolioData.summary}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary mb-4">
                                    <Award size={24} />
                                </div>
                                <h3 className="font-bold text-white mb-2">Experience</h3>
                                <p className="text-slate-400 text-sm">2.5+ Years in Full-Stack & AI</p>
                            </div>
                            <div className="p-6 rounded-2xl bg-slate-800/40 border border-slate-700/50">
                                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center text-secondary mb-4">
                                    <BookOpen size={24} />
                                </div>
                                <h3 className="font-bold text-white mb-2">Projects</h3>
                                <p className="text-slate-400 text-sm">Focused on Web Apps, AI & Automation</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-1"
                    >
                        <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <GraduationCap className="text-primary" />
                            Education
                        </h3>
                        <div className="space-y-8">
                            {portfolioData.education.map((edu, index) => (
                                <div key={index} className="relative pl-8 border-l-2 border-slate-700/50">
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-800 border-2 border-primary" />
                                    <h4 className="text-lg font-bold text-white mb-1">{edu.degree}</h4>
                                    <p className="text-primary font-medium text-sm mb-2">{edu.institution}</p>
                                    <div className="flex justify-between items-center text-xs text-slate-500">
                                        <span>{edu.result}</span>
                                        <span>{edu.year}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-3">
                            <BookOpen className="text-secondary" />
                            Key Trainings
                        </h3>
                        <ul className="grid grid-cols-1 gap-3">
                            {portfolioData.trainings.map((training, index) => (
                                <li key={index} className="flex items-center gap-2 text-slate-300 text-sm p-3 rounded-lg bg-white/5 border border-white/5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                                    {training}
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
