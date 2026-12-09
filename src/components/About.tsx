import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { Brain, Layers, Server, Cpu } from 'lucide-react';
import { profile } from '../data/profile';

const highlights = [
  { icon: Layers, title: 'Full-Stack Engineering', desc: 'Building responsive React frontends backed by Node.js, Express, Flask, and FastAPI.' },
  { icon: Brain, title: 'Applied AI & ML', desc: 'Training and evaluating sequence, classification, and neural architectures with TensorFlow and scikit-learn.' },
  { icon: Cpu, title: 'Computer Vision', desc: 'Developing real-time gesture and object pipelines with OpenCV, MediaPipe, and YOLOv8.' },
  { icon: Server, title: 'APIs & Data Systems', desc: 'Designing REST APIs and schemas across PostgreSQL and MongoDB.' },
];

const About = () => {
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
              subtitle={profile.headline}
            />
            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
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
