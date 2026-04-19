import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Mail, Phone, Linkedin, Github, ChevronDown, Briefcase, GraduationCap, Code, Award, User } from 'lucide-react';

const Portfolio = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: User },
    { id: 'about', label: 'About', icon: User },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: Code },
    { id: 'projects', label: 'Projects', icon: Award },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 w-full bg-slate-900/95 backdrop-blur-sm z-50 border-b border-purple-500/20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            >
              KK Simul
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-purple-400'
                      : 'text-gray-300 hover:text-purple-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-gray-300"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-slate-800 border-t border-purple-500/20"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-4 py-3 text-gray-300 hover:bg-slate-700 hover:text-purple-400 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Khairul Kabir Simul
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8">
              AI Developer & Full Stack Developer
            </p>
            <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
              2.5+ years of experience in AI development, full-stack web, and actionable insights. 
              Transforming complex data into business solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 bg-purple-600 text-white rounded-full font-medium hover:bg-purple-700 transition-colors"
              >
                Get In Touch
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 border-2 border-purple-400 text-purple-400 rounded-full font-medium hover:bg-purple-400/10 transition-colors"
              >
                View Projects
              </motion.button>
            </div>
          </motion.div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="mt-16"
          >
            <ChevronDown size={32} className="text-purple-400 mx-auto" />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              About Me
            </h2>
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-6">
                <p className="text-gray-300 text-lg">
                  I'm a motivated and detail-oriented Data Analyst with expertise in analyzing complex datasets, 
                  building interactive dashboards, and automating workflows to drive business decisions.
                </p>
                <p className="text-gray-300 text-lg">
                  With a strong background in Python, SQL, Power BI, and machine learning, I've successfully 
                  contributed to various projects including LGED's WeCARE initiative, delivering actionable 
                  insights that improved reporting accuracy by 30%.
                </p>
                <div className="flex flex-wrap gap-3 pt-4">
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm">Python</span>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm">Machine Learning</span>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm">Power BI</span>
                  <span className="px-4 py-2 bg-purple-500/20 text-purple-300 rounded-full text-sm">SQL</span>
                </div>
              </div>
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
                <h3 className="text-2xl font-bold text-purple-400 mb-6">Education</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-start gap-3">
                      <GraduationCap className="text-purple-400 mt-1" size={24} />
                      <div>
                        <h4 className="text-white font-semibold">B.Sc. in Computer Science</h4>
                        <p className="text-gray-400">Gono Bishwabidyalay</p>
                        <p className="text-gray-500 text-sm">CGPA: 3.08/4.00 | October 2021</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="text-purple-400 mt-1" size={24} />
                      <div>
                        <h4 className="text-white font-semibold">Higher Secondary School (HSC)</h4>
                        <p className="text-gray-400">Jamal Degree College, Rajshahi Board</p>
                        <p className="text-gray-500 text-sm">GPA: 3.42/5.00 | 2016</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-2">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="text-purple-400 mt-1" size={24} />
                      <div>
                        <h4 className="text-white font-semibold">Secondary School Certificate (SSC)</h4>
                        <p className="text-gray-400">Zenat M.S. High School, Rajshahi Board</p>
                        <p className="text-gray-500 text-sm">GPA: 4.06/5.00 | 2013</p>
                      </div>
                    </div>
                  </div>
                  <div className="pt-4">
                    <h4 className="text-white font-semibold mb-2">Certifications</h4>
                    <ul className="space-y-2 text-gray-400 text-sm">
                      <li>• Data Science Certificate - Ostad</li>
                      <li>• Power BI for Data Analysis - Logic Prodigy</li>
                      <li>• NLP - Innovative Skills</li>
                      <li>• Computer Vision - Innovative Skills</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="min-h-screen flex items-center py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Experience
            </h2>
            <div className="space-y-8">
              {[
                {
                  company: 'WAY-WISE TECH',
                  role: 'AI Developer',
                  period: 'February 1, 2026 - Present',
                  achievements: [
                    'Working as an AI Developer focusing on AI-based full-stack solutions',
                    'Utilizing React, Next.js, Django, and FastAPI combined with AI & Machine Learning',
                    'Developing automated workflows using n8n, Zapier, and make.com'
                  ]
                },
                {
                  company: 'Jvai',
                  role: 'Junior Data Scientist',
                  period: 'July 2025 - March 5, 2026',
                  achievements: [
                    'Developed AI-powered predictive models using Python and ML techniques',
                    'Built and deployed voice agents using Eleven Labs API',
                    'Created automated workflows using n8n and Zapier',
                    'Performed data cleaning, feature engineering, and EDA'
                  ]
                },
                {
                  company: 'Software Intelligence Ltd',
                  role: 'Machine Learning Engineer (Remote)',
                  period: 'February 2025 - June 2025',
                  achievements: [
                    'Developed predictive models using supervised and unsupervised learning',
                    'Optimized model performance through hyperparameter tuning',
                    'Collaborated with cross-functional teams to integrate AI solutions'
                  ]
                },
                {
                  company: 'Development Design Consultants Ltd (LGED)',
                  role: 'Data Analyst',
                  period: 'January 2024 - February 2025',
                  achievements: [
                    'Improved efficiency by 25% through optimized data workflows',
                    'Built interactive Power BI dashboards for real-time insights',
                    'Increased reporting accuracy by 30% using KoboToolbox',
                    'Automated data processing scripts in Python'
                  ]
                },
                {
                  company: 'Engineering and Planning Consultants Ltd',
                  role: 'Database Manager',
                  period: 'April 2023 - January 2024',
                  achievements: [
                    'Managed database systems ensuring data integrity and security',
                    'Wrote complex SQL queries for large dataset operations',
                    'Designed efficient data collection and storage systems'
                  ]
                }
              ].map((job, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <Briefcase className="text-purple-400 mt-1" size={24} />
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-1">{job.role}</h3>
                      <p className="text-purple-400 font-medium mb-2">{job.company}</p>
                      <p className="text-gray-500 text-sm mb-4">{job.period}</p>
                      <ul className="space-y-2">
                        {job.achievements.map((achievement, i) => (
                          <li key={i} className="text-gray-300 text-sm flex items-start">
                            <span className="text-purple-400 mr-2">▹</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Skills & Technologies
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  category: 'Full Stack Web Development',
                  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Django', 'FastAPI', 'Bootstrap', 'Tailwind']
                },
                {
                  category: 'Machine Learning & AI',
                  skills: ['Predictive Modeling', 'Computer Vision', 'Deep Learning', 'NLP']
                },
                {
                  category: 'Data & Automation Tools',
                  skills: ['Python', 'SQL', 'n8n', 'Zapier', 'make.com']
                }
              ].map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
                >
                  <Code className="text-purple-400 mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-4">{category.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: 'RAG Project',
                  description: 'Data-driven solution for operational analytics and optimization using advanced retrieval techniques.'
                },
                {
                  title: 'Voice Agent Project',
                  description: 'Real-time AI voice assistant using Eleven Labs API for conversational interactions.'
                },
                {
                  title: 'Sales Forecasting',
                  description: 'Predictive models to forecast monthly sales trends with high accuracy.'
                },
                {
                  title: 'Customer Segmentation',
                  description: 'Applied clustering techniques for targeted marketing strategies and customer insights.'
                },
                {
                  title: 'NLP Feedback Analysis',
                  description: 'Pipeline to process textual feedback and extract actionable insights using NLP.'
                },
                {
                  title: 'Automation Workflow',
                  description: 'End-to-end workflows with n8n/Zapier for automated data processing and reporting.'
                }
              ].map((project, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-gradient-to-br from-slate-800/50 to-purple-900/20 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all cursor-pointer"
                >
                  <Award className="text-purple-400 mb-4" size={32} />
                  <h3 className="text-xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-gray-300">{project.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center py-20 px-4">
        <div className="max-w-4xl mx-auto w-full text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-gray-300 text-lg mb-12 max-w-2xl mx-auto">
              I'm always open to discussing new projects, opportunities, or collaborations. 
              Feel free to reach out!
            </p>
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <motion.a
                href="mailto:kh.kabir313@gmail.com"
                whileHover={{ scale: 1.05 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
              >
                <Mail className="text-purple-400 mx-auto mb-3" size={32} />
                <h3 className="text-white font-semibold mb-2">Email</h3>
                <p className="text-gray-400 text-sm">kh.kabir313@gmail.com</p>
              </motion.a>
              <motion.a
                href="tel:01743575796"
                whileHover={{ scale: 1.05 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
              >
                <Phone className="text-purple-400 mx-auto mb-3" size={32} />
                <h3 className="text-white font-semibold mb-2">Phone</h3>
                <p className="text-gray-400 text-sm">01743575796</p>
              </motion.a>
              <motion.a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all"
              >
                <Linkedin className="text-purple-400 mx-auto mb-3" size={32} />
                <h3 className="text-white font-semibold mb-2">LinkedIn</h3>
                <p className="text-gray-400 text-sm">Connect with me</p>
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/80 border-t border-purple-500/20 py-8 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 Khairul Kabir Simul. Built with React, Tailwind CSS & Framer Motion.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;