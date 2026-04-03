import React from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Clock, ArrowRight } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: 'The Future of EdTech: Trends to Watch in 2024',
    excerpt: 'Discover how AI and immersive technologies are reshaping the classroom experience.',
    category: 'EdTech',
    date: 'March 24, 2024',
    readTime: '5 min read',
    image: 'https://picsum.photos/seed/edtech-blog/800/500'
  },
  {
    id: 2,
    title: '10 Tips for Optimizing Your Business Website',
    excerpt: 'Learn the essential strategies to improve your site speed, SEO, and conversion rates.',
    category: 'Web Dev',
    date: 'March 18, 2024',
    readTime: '8 min read',
    image: 'https://picsum.photos/seed/web-blog/800/500'
  },
  {
    id: 3,
    title: 'Building Scalable School Portals',
    excerpt: 'A deep dive into the architecture of modern educational management systems.',
    category: 'Tutorial',
    date: 'March 10, 2024',
    readTime: '12 min read',
    image: 'https://picsum.photos/seed/portal-blog/800/500'
  }
];

export default function Education() {
  return (
    <div className="pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-brand-dark mb-6">Learning Hub</h1>
          <p className="text-xl text-brand-dark/60 max-w-2xl mx-auto">
            Insights, tutorials, and strategies to help you navigate the digital landscape.
          </p>
        </div>

        {/* Search & Categories */}
        <div className="flex flex-col md:flex-row gap-6 mb-16">
          <div className="relative flex-grow">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search articles..."
              className="w-full pl-14 pr-6 py-4 rounded-2xl bg-gray-50 border border-gray-100 focus:border-brand-neon outline-none transition-all"
            />
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 md:pb-0">
            {['All', 'Web Dev', 'EdTech', 'Tutorials', 'Growth'].map(cat => (
              <button key={cat} className="px-6 py-4 rounded-2xl bg-gray-100 text-brand-dark font-bold whitespace-nowrap hover:bg-gray-200 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, i) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 hover:shadow-2xl transition-all"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-white/90 backdrop-blur-md px-4 py-1 rounded-full text-xs font-bold text-brand-dark">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-brand-dark/40 mb-4">
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {article.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen size={14} />
                    {article.readTime}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-brand-dark mb-4 group-hover:text-brand-neon transition-colors">
                  {article.title}
                </h3>
                <p className="text-brand-dark/60 mb-8 leading-relaxed">
                  {article.excerpt}
                </p>
                <button className="flex items-center gap-2 text-brand-dark font-bold group-hover:gap-4 transition-all">
                  Read Article
                  <ArrowRight size={20} className="text-brand-neon" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-32 bg-brand-dark rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-accent/10 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Stay Ahead of the Curve</h2>
            <p className="text-brand-light/60 mb-10">
              Subscribe to our newsletter for the latest tech tips, tutorials, and digital growth strategies.
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-grow px-8 py-5 rounded-2xl bg-white/10 border border-white/10 focus:border-brand-neon outline-none transition-all text-white"
              />
              <button className="bg-brand-accent text-brand-dark px-10 py-5 rounded-2xl font-bold hover:bg-brand-neon transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
