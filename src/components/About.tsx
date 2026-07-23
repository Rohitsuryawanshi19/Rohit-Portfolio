import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Brain, Code, Sparkles, Cpu } from 'lucide-react';

const About = () => {
  const highlights = [
    { icon: Brain, title: "Deep Learning", desc: "Architecting neural networks for complex pattern recognition." },
    { icon: Code, title: "Problem Solving", desc: "Translating theoretical research into production-ready code." },
    { icon: Sparkles, title: "Artificial Intelligence", desc: "Developing autonomous systems and generative models." },
    { icon: Cpu, title: "Computer Vision", desc: "Real-time object detection and spatial analysis." }
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <SectionHeading 
              title="About Me" 
              subtitle="Bridging the gap between human intuition and machine intelligence."
            />
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              <p>
                I am a dedicated AI Engineer with a profound passion for Deep Learning, Machine Learning, and Computer Vision. 
                Currently pursuing my B.Tech at VIT Bhopal University, I focus on building real-world AI applications that solve 
                tangible problems.
              </p>
              <p>
                My journey in technology is driven by a relentless curiosity to understand how machines can perceive and interact 
                with the world. From developing real-time sign language converters to sophisticated fake news detectors, 
                I thrive on the challenge of turning complex data into actionable insights.
              </p>
              <p>
                I believe in the power of research-driven development and am constantly exploring the frontiers of Generative AI 
                and Transformer models to push the boundaries of what's possible.
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <GlassCard className="p-8 h-full">
                  <div className="p-3 bg-purple-500/10 rounded-xl w-fit mb-4">
                    <item.icon className="text-purple-500" size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;