import React from 'react';
import { motion } from 'framer-motion';

export const ResultsSection = () => {
  const features = [
    { title: 'Actionable Insights', description: 'Identify patterns, risks, and opportunities — and act on them instantly.' },
    { title: 'Intelligent Automation', description: 'Seamlessly automate workflows, enhance operations, and drive efficiencies.' },
    { title: 'Predictive Decisioning', description: 'Empower teams with AI-driven recommendations that reduce guesswork.' },
    { title: 'Enterprise-Grade Scalability', description: 'Built for large-scale organizations with agility, security, and reliability.' },
  ];

  return (
    <section className="w-full py-32 px-4 bg-white ">
      <div className="max-w-6xl mx-auto border border-blue-500 rounded-[3rem] p-12 md:p-20 relative overflow-hidden">

        {/* Header Section */}
        <div className="text-center mb-16 space-y-2">
          <h2 className="text-3xl md:text-5xl font-bold text-[#003060]">
            Most AI platforms give you <span className="text-[#004b8d]/60">insights.</span>
          </h2>
          <p className="text-3xl md:text-5xl font-bold text-[#10b981] pb-4">
            aktionable.ai gives you results.
          </p>
          <p className="text-slate-500 font-medium max-w-xl mx-auto text-sm md:text-base leading-relaxed">
            Unlike traditional analytics systems, our platform is built to bridge the gap between insight and action—delivering real outcomes, not just reports.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side: Collaboration Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/assets/result.jpg"
              alt="Team Results"
              className="rounded-[2rem] shadow-xl w-full h-[400px] object-cover"
            />
          </motion.div>

          {/* Right Side: Small Features with Blue Outlines & Deep Shadows */}
          <div className="flex flex-col gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -4, borderColor: "#004b8d" }}
                className="bg-white p-6 rounded-[1.5rem] 
                           border border-blue-50
                           shadow-[0_12px_30px_-10px_rgba(0,0,0,0.1)] 
                           hover:shadow-[0_20px_40px_-12px_rgba(0,75,141,0.2)]
                           transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-[#10b981] mb-1">
                  {feature.title}
                </h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-[95%]">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};