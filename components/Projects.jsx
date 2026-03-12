'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { ExternalLink, Github, Layers } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects" className="py-24 px-6 bg-slate-900/50">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl font-bold mb-4">
                            Featured <span className="text-gradient">Projects</span>
                        </h2>
                        <p className="text-slate-400 max-w-xl">
                            Exploring the intersection of data science, AI, and automation through real-world applications.
                        </p>
                    </motion.div>

                    <motion.a
                        href="#"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-2 text-primary font-bold hover:underline"
                    >
                        See all projects <ExternalLink size={18} />
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {portfolioData.projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative h-[350px] rounded-3xl overflow-hidden bg-slate-800 border border-slate-700/50"
                        >
                            {/* Decorative background element since we don't have images */}
                            <div className="absolute inset-0 bg-linear-to-br from-primary/10 to-secondary/10" />
                            <div className="absolute top-10 right-10 opacity-20 group-hover:opacity-40 transition-opacity">
                                <Layers size={100} />
                            </div>

                            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-linear-to-t from-slate-900 via-slate-900/40 to-transparent">
                                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-400 text-sm mb-6 line-clamp-2">
                                    {project.description}
                                </p>

                                <div className="flex items-center gap-4">
                                    <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-primary transition-all cursor-pointer">

                                    <a href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    >
                                        <Github size={20} />
                                    </a>
                                    </button>

                                    <a
                                        href={project.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 py-2 text-center rounded-lg bg-primary/20 border border-primary/20 text-primary font-bold hover:bg-primary hover:text-white transition-all cursor-pointer"
                                    >
                                        Live Demo
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
