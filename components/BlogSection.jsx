import React from 'react';

const blogPosts = [
  {
    id: 1,
    image: '/assets/blog1.jpg',
    author: 'Luca Barreani',
    date: 'March 17, 2025',
    title: 'How Intelligent Automation is Changing Enterprises',
  },
  {
    id: 2,
    image: '/assets/blog2.jpg',
    author: 'Luca Barreani',
    date: 'March 17, 2025',
    title: 'From Data to Action: Why Insights Alone Aren\'t Enough',
  },
  {
    id: 3,
    image: '/assets/blog3.jpg',
    author: 'Luca Barreani',
    date: 'March 17, 2025',
    title: 'Real-World AI: Success Stories Across Industries',
  }
];

export const BlogSection = () => {
  return (
    <section className="bg-slate-50 py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-[#10b981] mb-4">
            Insights That Power Action.
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            Stay ahead with expert articles on AI, business automation, and actionable intelligence. Discover trends, tips, and real-world strategies to drive smarter decisions and better outcomes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <div key={post.id} className="bg-white rounded-[2rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col group">
              <div className="h-48 overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center space-x-3 mb-6">

                  {/* Author / Profile Pill */}
                  <div className="flex items-center bg-[#f1f5f9] rounded-full pl-1 pr-4 py-1 gap-3 border border-slate-200/50 shadow-sm">
                    {/* Icon Container: Blue circle with white icon */}
                    <div className="w-7 h-7 rounded-full bg-[#004b8d] flex items-center justify-center p-2 shadow-inner">
                      <img
                        src="/public/assets/profile.png"
                        alt="Author"
                        className="w-full h-full brightness-0 invert"
                      />
                    </div>
                    {/* Text Span */}
                    <span className="text-slate-700 font-semibold text-sm whitespace-nowrap">
                      {post.author}
                    </span>
                  </div>

                  {/* Date / Calendar Pill */}
                  <div className="flex items-center bg-[#f1f5f9] rounded-full pl-1 pr-4 py-1 gap-3 border border-slate-200/50 shadow-sm">
                    {/* Icon Container: Blue circle with white icon */}
                    <div className="w-7 h-7 rounded-full bg-[#004b8d] flex items-center justify-center p-2 shadow-inner">
                      <img
                        src="/public/assets/Calender.png"
                        alt="Date"
                        className="w-full h-full brightness-0 invert"
                      />
                    </div>
                    {/* Text Span */}
                    <span className="text-slate-700 font-semibold text-sm whitespace-nowrap">
                      {post.date}
                    </span>
                  </div>

                </div>

                <h3 className="text-xl font-bold text-[#003060] mb-8 flex-grow leading-snug group-hover:text-[#004b8d] transition-colors">
                  {post.title}
                </h3>

                <button className="w-fit px-8 py-2 bg-[#004b8d] hover:bg-[#003a6d] text-white rounded-full font-semibold transition-all shadow-md group-hover:shadow-lg text-sm">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
