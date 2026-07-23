import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';
import { FileText, Search } from 'lucide-react';

const Research = () => {
  return (
    <section id="research" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Research & Publications" 
          subtitle="Exploring the theoretical foundations of Artificial Intelligence."
          align="center"
        />

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <GlassCard className="p-12 text-center border-dashed border-2 border-white/10">
              <div className="inline-flex p-4 bg-purple-500/10 rounded-full mb-6">
                <Search className="text-purple-500" size={40} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">Future Publications</h3>
              <p className="text-muted-foreground text-lg mb-8">
                I am currently working on several research papers focusing on Computer Vision and NLP. 
                Upcoming IEEE publications and research findings will be showcased here.
              </p>
              <div className="flex justify-center gap-4">
                <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm text-white/60 flex items-center gap-2">
                  <FileText size={16} /> Deep Learning
                </div>
                <div className="px-4 py-2 bg-white/5 rounded-lg border border-white/10 text-sm text-white/60 flex items-center gap-2">
                  <FileText size={16} /> Computer Vision
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Research;