import React, { useState, useEffect } from 'react';

export const ServiceCard = ({ id, title, description, highlight, image, index, imagePosition = 'right' }) => {
  const [isVisible, setIsVisible] = useState(false);
  const isImageLeft = imagePosition === 'left';
  const tabOffset = index * 40;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`card-${id}`);
    if (element) observer.observe(element);

    return () => {
      if (element) observer.unobserve(element);
    };
  }, [id]);

  return (
    <div id={`card-${id}`} className="relative pt-10">
      {/* Card Tab Header - Offset based on index */}
      <div className="absolute top-0 z-20" style={{ left: `${40 + tabOffset}px` }}>
        <div className="bg-white border-t-2 border border-blue-500 px-8 py-2 rounded-t-xl shadow-sm -mb-0.5 pb-3">
          <span className="text-[#004b8d] font-bold text-base">{id}</span>
        </div>
      </div>

      {/* Main Card Content with animation */}
      <div className={`relative z-10 bg-white rounded-3xl border border-blue-500 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.1)] p-6 md:p-12 flex items-center transition-all duration-700 ${isVisible
        ? 'opacity-100 translate-y-0 scale-100'
        : 'opacity-0 translate-y-12 scale-95'
        }`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center w-full">

          {/* Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-4xl font-bold text-[#10b981] leading-tight">
              {title}
            </h3>

            <p className="text-[#475569] text-sm md:text-lg leading-relaxed">
              {description}
            </p>

            <p className="text-[#003060] text-sm md:text-lg font-semibold leading-relaxed">
              {highlight}
            </p>

            <button className="bg-[#004b8d] hover:bg-[#003a6d] text-white px-6 md:px-8 py-2 md:py-3 rounded-full font-semibold text-sm md:text-base transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95">
              Explore
            </button>
          </div>

          {/* Image Side */}
          <div className="relative flex justify-center">
            <div className="w-full md:w-[431px] h-[400px] md:h-[536px] rounded-3xl overflow-hidden shadow-inner bg-slate-100">
              <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};