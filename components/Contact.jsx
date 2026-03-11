'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '@/data/portfolioData';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
    const contactInfo = [
        {
            label: 'Email',
            value: portfolioData.contact.email,
            icon: <Mail />,
            href: `mailto:${portfolioData.contact.email}`,
            color: 'bg-blue-500/20 text-blue-400'
        },
        {
            label: 'Phone',
            value: portfolioData.contact.phone,
            icon: <Phone />,
            href: `tel:${portfolioData.contact.phone}`,
            color: 'bg-green-500/20 text-green-400'
        },
        {
            label: 'LinkedIn',
            value: 'Khairul Kabir Simul',
            icon: <Linkedin />,
            href: portfolioData.contact.linkedin,
            color: 'bg-indigo-500/20 text-indigo-400'
        },
    ];

    return (
        <section id="contact" className="py-24 px-6 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl font-bold mb-4">
                        Let&apos;s <span className="text-gradient">Connect</span>
                    </h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        I&apos;m currently looking for new opportunities. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {contactInfo.map((info, idx) => (
                                <a
                                    key={idx}
                                    href={info.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-6 rounded-3xl bg-slate-800/40 border border-slate-700/50 hover:border-primary/50 transition-all flex flex-col items-center text-center group"
                                >
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${info.color}`}>
                                        {info.icon}
                                    </div>
                                    <span className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{info.label}</span>
                                    <span className="text-sm font-medium text-slate-200">{info.value}</span>
                                </a>
                            ))}
                        </div>

                        <div className="p-8 rounded-3xl bg-linear-to-br from-primary/20 to-secondary/20 border border-white/5">
                            <h4 className="text-xl font-bold mb-4">Social Presence</h4>
                            <div className="flex gap-4">
                                <a href={portfolioData.contact.github} className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white hover:bg-primary transition-colors">
                                    <Github size={24} />
                                </a>
                                <a href={portfolioData.contact.linkedin} className="w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center text-white hover:bg-primary transition-colors">
                                    <Linkedin size={24} />
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Simple Contact Form Placeholder/Visual */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-10 rounded-[40px] glass-morphism border border-white/10 shadow-2xl"
                    >
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-400 ml-1">Your Name</label>
                                <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-slate-700 focus:border-primary outline-none transition-colors text-white" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-400 ml-1">Email Address</label>
                                <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-slate-700 focus:border-primary outline-none transition-colors text-white" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-400 ml-1">Your Message</label>
                                <textarea rows="4" placeholder="How can I help you?" className="w-full px-6 py-4 rounded-2xl bg-slate-900 border border-slate-700 focus:border-primary outline-none transition-colors text-white resize-none"></textarea>
                            </div>
                            <button className="w-full py-5 rounded-2xl bg-primary text-white font-bold flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                                Send Message <Send size={20} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>

            <footer className="mt-24 pt-12 pb-8 border-t border-white/5 text-center">
                <p className="text-slate-500 text-sm">
                    © {new Date().getFullYear()} {portfolioData.name}. All rights reserved.
                </p>
            </footer>
        </section>
    );
};

export default Contact;
