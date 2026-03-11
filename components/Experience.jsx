'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-24 px-6 bg-slate-900/50">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        Professional <span className="text-gradient">Journey</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        My career path in Data Science and Machine Learning, focusing on building intelligent solutions.
                    </p>
                </motion.div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary via-secondary to-transparent" />

                    <div className="space-y-12">
                        {portfolioData.experience.map((exp, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className={`relative flex flex-col md:flex-row items-center justify-between ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
                            >
                                {/* Dot */}
                                <div className="absolute left-8 md:left-1/2 -ml-[9px] w-5 h-5 rounded-full bg-slate-900 border-4 border-primary z-10" />

                                {/* Content Card */}
                                <div className="w-full md:w-[45%] ml-16 md:ml-0">
                                    <div className="p-8 rounded-3xl bg-linear-to-br from-primary/20 to-secondary/20 border border-white/5 hover:border-primary/50 transition-all group">
                                        <span className="text-primary font-bold text-sm block mb-2">{exp.period}</span>
                                        <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                                        <p className="text-secondary font-medium mb-6">{exp.company}</p>

                                        <ul className="space-y-3">
                                            {exp.description.map((item, idx) => (
                                                <li key={idx} className="flex gap-3 text-sm text-slate-400">
                                                    <span className="text-primary mt-1">▹</span>
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                {/* Empty space for alignment */}
                                <div className="hidden md:block w-[45%]" />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Experience;
