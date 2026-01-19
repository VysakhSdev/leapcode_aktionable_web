import React from 'react';

export const Hero = () => {
  return (
    <section className="relative w-full min-h-[90vh] flex flex-col overflow-hidden bg-white pt-20">
      {/* Background Layer: Video Only */}
      <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
        {/* Removed Gradient Div */}
        <video
          src="/assets/flowing last -024-07-24-16-27-42-utc_1.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover select-none opacity-100"
        /* Changed object-contain to object-cover and removed mix-blend-multiply */
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 flex-grow flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-20">

        {/* Top Section: Text Content */}
        <div className="max-w-2xl mt-10 md:mt-20">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
            <span className="text-[#10b981]">Smarter AI.</span><br />
            <span className="text-[#003060]">Real Results.</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-500 leading-relaxed  max-w-lg">
            Unlock the power of real-world AI. aktionable.ai empowers businesses
            with intelligent insights and ready-to-implement actions, designed
            for tangible impact, not just theory.
          </p>
        </div>

        {/* Center Section: Button */}
        <div className="flex justify-center items-center w-full py-5">
          <button className="bg-[#004b8d] hover:bg-[#003a6d] text-white px-10 py-5 rounded-full font-bold transition-all shadow-2xl hover:scale-110 flex items-center justify-center text-xl z-20">
            Request Demo
          </button>
        </div>

        {/* Bottom Spacer */}
        <div className="hidden md:block h-20"></div>
      </div>
    </section>
  );
};