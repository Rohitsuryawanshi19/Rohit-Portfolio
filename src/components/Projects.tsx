import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Github, ExternalLink, Layers } from 'lucide-react';

const projects = [
  {
    title: "Fake News Detector",
    category: "Machine Learning",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800",
    stack: ["Python", "Flask", "NLTK", "Scikit-learn"],
    desc: "A robust text classification system that detects misinformation using Logistic Regression and advanced NLP techniques.",
    features: ["Real-time analysis", "High accuracy classification", "Responsive web interface"]
  },
  {
    title: "VisionVogue",
    category: "Full Stack E-Commerce",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800",
    stack: ["React", "Node.js", "Express", "Tailwind"],
    desc: "A premium e-commerce platform featuring advanced product filtering, seamless cart management, and a modern UI.",
    features: ["Dynamic filtering", "Secure checkout flow", "Optimized performance"]
  },
  {
    title: "ISL to Speech Converter",
    category: "Computer Vision",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800",
    stack: ["Python", "OpenCV", "MediaPipe", "ParlerTTS"],
    desc: "Real-time Indian Sign Language recognition system that converts hand gestures into natural-sounding speech.",
    features: ["Gesture recognition", "Low latency processing", "Accessibility focused"]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Featured Projects" 
          subtitle="A selection of my recent work in AI and Web Development."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="group h-full flex flex-col">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 text-xs font-bold bg-purple-500 text-white rounded-full uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-white mb-3">{project.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                    {project.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.map((tech, j) => (
                      <span key={j} className="text-[10px] font-mono px-2 py-1 bg-white/5 border border-white/10 text-white/60 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex items-center gap-4">
                    <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-purple-400 transition-colors">
                      <Github size={18} /> Code
                    </button>
                    <button className="flex items-center gap-2 text-sm font-bold text-white hover:text-purple-400 transition-colors">
                      <ExternalLink size={18} /> Demo
                    </button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;