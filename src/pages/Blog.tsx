import React from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';

const Blog = () => {
  const featuredPost = {
    title: 'The Future of Online Learning: Trends to Watch in 2024',
    excerpt: 'Discover the latest innovations and trends shaping the future of digital education and how they will impact learners worldwide.',
    author: 'Priya Sharma',
    date: 'December 15, 2024',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=400&fit=crop',
    category: 'Education Technology',
  };

  const posts = [
    {
      title: '10 Tips for Effective Online Learning',
      excerpt: 'Master the art of online learning with these proven strategies for success.',
      author: 'Amit Patel',
      date: 'December 12, 2024',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop',
      category: 'Study Tips',
    },
    {
      title: 'How AI is Transforming Education',
      excerpt: 'Explore how artificial intelligence is revolutionizing the way we learn and teach.',
      author: 'Sneha Reddy',
      date: 'December 10, 2024',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=250&fit=crop',
      category: 'Technology',
    },
    {
      title: 'Building a Successful Career in Tech',
      excerpt: 'A comprehensive guide to launching and advancing your technology career.',
      author: 'Rajesh Kumar',
      date: 'December 8, 2024',
      readTime: '7 min read',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=250&fit=crop',
      category: 'Career',
    },
    {
      title: 'The Power of Microlearning',
      excerpt: 'Learn how bite-sized lessons can lead to better retention and faster skill acquisition.',
      author: 'Priya Sharma',
      date: 'December 5, 2024',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=250&fit=crop',
      category: 'Learning Methods',
    },
    {
      title: 'Mastering Time Management as a Student',
      excerpt: 'Practical strategies to balance learning, work, and personal life effectively.',
      author: 'Amit Patel',
      date: 'December 3, 2024',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=250&fit=crop',
      category: 'Productivity',
    },
    {
      title: 'The Rise of Skill-Based Learning',
      excerpt: 'Why practical skills are becoming more valuable than traditional degrees.',
      author: 'Sneha Reddy',
      date: 'December 1, 2024',
      readTime: '6 min read',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop',
      category: 'Industry Insights',
    },
  ];

  const categories = [
    'All Posts',
    'Education Technology',
    'Study Tips',
    'Career',
    'Technology',
    'Learning Methods',
    'Productivity',
  ];

  return (
    <div className="pt-16">
      <section className="bg-gradient-to-br from-purple-50 via-white to-blue-50 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h1 className="text-5xl font-bold mb-6">Avyaas Blog</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Insights, tips, and stories to help you learn better and achieve your goals
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl animate-fade-in hover:shadow-2xl transition-shadow">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative overflow-hidden group">
                <img
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <span className="text-primary font-semibold mb-3">{featuredPost.category}</span>
                <h2 className="text-3xl font-bold mb-4 hover:text-primary transition-colors cursor-pointer">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                <div className="flex items-center gap-6 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{featuredPost.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
                <Button className="w-fit group">
                  Read More
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 mb-12 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full transition-all ${
                  index === 0
                    ? 'bg-primary text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all cursor-pointer animate-fade-in group hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-500">{post.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button size="lg" variant="outline">Load More Articles</Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-primary to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 opacity-90">Subscribe to our newsletter for the latest insights</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-lg text-gray-900"
            />
            <Button size="lg" className="bg-white text-primary hover:bg-gray-100">
              Subscribe
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
