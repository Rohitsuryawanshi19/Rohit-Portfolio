import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, Calendar, Award, Sparkles } from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import GlassCard from './ui/GlassCard';

const educationData = [
  {
    degree: "Bachelor of Technology (B.Tech) in Computer Science Engineering",
    institution: "VIT Bhopal University, Bhopal, India",
    duration: "August 2023 – August 2027",
    status: "Currently Pursuing",
    grade: "CGPA: 8.51",
    description: [
      "Building a strong foundation in Computer Science, Artificial Intelligence, Machine Learning, Data Structures, Algorithms, and Full Stack Development.",
      "Actively developing real-world projects and improving problem-solving skills through coding platforms and research."
    ],
    icon: GraduationCap,
    color: "from-purple-500 to-blue-500"
  },
  {
    degree: "Higher Secondary Education (Class XII)",
    institution: "Matoshree College, Nashik, India",
    duration: "May 2021 – May 2023",
    grade: "Percentage: 75.33%",
    description: [
      "Completed Higher Secondary Education with a focus on Science and Mathematics.",
      "Developed analytical thinking and programming fundamentals."
    ],
    icon: School,
    color: "from-blue-500 to-cyan-500"
  },
  {
    degree: "Secondary School Education (Class X)",
    institution: "New Maratha High School, Nashik, India",
    duration: "Passing Year: 2021",
    grade: "Percentage: 95.20%",
    description: [
      "Completed secondary education with strong academic performance.",
      "Built a solid academic foundation and developed an interest in technology and software development."
    ],
    icon: Award,
    color: "from-cyan-500 to-purple-500"
  }
];

const Education = () => {
  return (
    <section id="education" className="relative py-24 bg-background overflow-hidden">
      {/* Parallax Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div 
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-[10%] opacity-10"
        >
          <GraduationCap size={120} className="text-purple-500" />
        </motion.div>
        <motion.div 
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -10, 0]
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 right-[10%] opacity-10"
        >
          <Sparkles size={100} className="text-blue-500" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center justify-center gap-4 mb-2">
          <GraduationCap className="text-purple-500 animate-bounce" size={32} />
          <SectionHeading 
            title="Academic Foundation" 
            subtitle="My educational journey and academic achievements."
            align="center"
          />
        </div>

        <div className="max-w-5xl mx-auto mt-16 relative">
          {/* Vertical Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500 via-blue-500 to-transparent md:-translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {educationData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center gap-8 ${
                  idx % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.5)] z-20 md:-translate-x-1/2 hidden md:block" />

                {/* Content Card */}
                <div className="w-full md:w-[45%]">
                  <GlassCard className="p-8 group hover:border-purple-500/50 transition-all duration-500">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${item.color} bg-opacity-10`}>
                        <item.icon className="text-white" size={24} />
                      </div>
                      {item.status && (
                        <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-full animate-pulse">
                          {item.status}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-blue-400 transition-all">
                      {item.degree}
                    </h3>
                    
                    <div className="flex flex-col gap-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <School size={14} className="text-purple-500" />
                        {item.institution}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} className="text-blue-500" />
                        {item.duration}
                      </div>
                    </div>

                    <div className="inline-block px-3 py-1 mb-4 text-xs font-mono font-bold bg-white/5 border border-white/10 rounded text-purple-300">
                      {item.grade}
                    </div>

                    <ul className="space-y-2">
                      {item.description.map((desc, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>

                {/* Spacer for desktop layout */}
                <div className="hidden md:block md:w-[45%]" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;