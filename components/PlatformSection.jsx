import React, { useState, useEffect } from 'react';
import { Play } from 'lucide-react';

export const PlatformSection = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('platform-section');
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, []);

  return (
    <section
      id="platform-section"
      className={`relative w-screen left-1/2 right-1/2 -mx-[50vw] min-h-[600px] md:h-[792px] flex flex-col items-center justify-center overflow-hidden my-12 transform transition-all duration-700 ${isVisible
          ? 'opacity-100 translate-y-0'
          : 'opacity-0 translate-y-12'
        }`}
      style={{
        backgroundImage: 'url(/assets/blurscreen.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 md:px-8 space-y-8 md:space-y-12 w-full">

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-center leading-tight max-w-4xl">
          <span className="text-[#003060]">Explore our </span>
          <span className="text-[#10b981]">Smarter AI</span>
          <span className="text-[#003060]"> Platform</span>
        </h2>

        <button className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-[#10b981] to-[#0ea5e9] rounded-full opacity-75 group-hover:opacity-100 blur-md transition duration-300 animate-pulse"></div>
          <div className="relative bg-[#10b981] hover:bg-[#0d9960] text-white rounded-full p-4 md:p-6 transition-all duration-300 group-hover:scale-110 shadow-2xl flex items-center justify-center w-16 h-16 md:w-20 md:h-20">
            <Play className="w-7 md:w-10 h-7 md:h-10 fill-current" />
          </div>
        </button>

        <div className="text-center space-y-3 md:space-y-4 max-w-3xl">
          <h3 className="text-xl md:text-3xl lg:text-4xl font-bold text-[#003060]">
            Most AI platforms give you insights.
          </h3>
          <p className="text-lg md:text-2xl lg:text-3xl font-semibold text-[#10b981]">
            aktionable.ai gives you results.
          </p>
        </div>
      </div>
    </section>
  );
};
