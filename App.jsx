import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServiceCard } from './components/ServiceCard';
import { PlatformSection } from './components/PlatformSection';
import { BlogSection } from './components/BlogSection';
import { Footer } from './components/Footer';
import { ResultsSection } from './components/ResultsSection';

const App = () => {
  const services = [
    {
      id: 'AssistiQ',
      title: 'Smart Virtual Agent for Effortless Customer Support',
      description: "Effortlessly integrating with your existing systems — whether it's your CRM, HRMS, finance, or support platforms — AssistiQ intelligently handles customer queries, automates responses, and enhances operational efficiency.",
      highlight: 'An advanced, human-like AI agent designed to transform customer interactions and drive higher satisfaction.',
      image: '/assets/service1.jpg',
    },
    {
      id: 'AgreeSense',
      title: 'Smarter Contract Management with AI',
      description: 'Your AI-powered contract management assistant designed to streamline how you manage legal agreements. With AgreeSense, you can accelerate contract cycles, reduce legal risks, and drive smarter business decisions—all powered by AI.',
      highlight: 'Experience faster, safer, and smarter contract management with AgreeSense.',
      image: '/assets/service2.jpg',
    },
    {
      id: 'UnifyX',
      title: 'Make Your Enterprise Smarter by Empowering Your Workforce',
      description: "Managing hundreds of applications shouldn't mean complexity for your employees. UnifyX simplifies enterprise workflows by integrating all your business applications into a single, unified platform.",
      highlight: 'Transform employee productivity with UnifyX — one platform, endless possibilities.',
      image: '/assets/service3.jpg',
    }
  ];

  return (
    <div className="min-h-screen flex flex-col font-['Inter',_sans-serif] bg-slate-50 overflow-x-hidden">
      <Navbar />
      <main className="flex-grow w-full">
      <Hero />

        <section className="relative py-20 px-4 md:px-8 max-w-7xl mx-auto w-full">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="sticky w-full mb-32 "
            
            >
              <ServiceCard
                {...service}
                index={index}
              />
            </div>
          ))}
        </section>

        <section className="w-full ">
          <PlatformSection />
        </section>
        <ResultsSection className="w-full p" />

        <BlogSection />

      </main>
      <Footer />
    </div>
  );
};

export default App;