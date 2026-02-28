import { Calendar, Clock, ArrowRight, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Blog() {
  const [dynamicPosts, setDynamicPosts] = useState<any[]>([]);

  useEffect(() => {
    const articles = JSON.parse(localStorage.getItem("blogArticles") || "[]");
    setDynamicPosts(articles);
  }, []);
  const featuredPost = {
    title: "The Complete Guide to Local SEO in 2026: Dominate Your Market",
    excerpt: "Local SEO has evolved dramatically. Learn the latest strategies to ensure your business shows up when customers in your area are searching for your services.",
    image: "https://images.unsplash.com/photo-1610320022580-5295faad847c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMGJ1c2luZXNzJTIwc3RvcmVmcm9udCUyMHNtYWxsfGVufDF8fHx8MTc3MTgyMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Local SEO",
    date: "February 20, 2026",
    readTime: "12 min read",
    author: "Sarah Johnson",
  };

  const blogPosts = [
    {
      title: "Modern Web Development: Building SEO-Friendly Websites from the Ground Up",
      excerpt: "Learn how combining cutting-edge web development practices with SEO principles creates websites that rank well and convert visitors.",
      image: "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMHByb2dyYW1tZXJ8ZW58MXx8fHwxNzcxODIzNjU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Web Development",
      date: "February 22, 2026",
      readTime: "10 min read",
      author: "David Kim",
    },
    {
      title: "Why Your Website Speed Matters More Than Ever for SEO",
      excerpt: "Google's Core Web Vitals are now a ranking factor. Discover how to optimize your site speed and improve user experience.",
      image: "https://images.unsplash.com/photo-1743796055664-3473eedab36e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFyY2glMjBlbmdpbmUlMjBvcHRpbWl6YXRpb24lMjBsYXB0b3AlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Technical SEO",
      date: "February 18, 2026",
      readTime: "8 min read",
      author: "Michael Chen",
    },
    {
      title: "Content Marketing Strategy: Creating Content That Actually Ranks",
      excerpt: "Stop creating content that no one reads. Learn how to craft blog posts and articles that both Google and your audience will love.",
      image: "https://images.unsplash.com/photo-1758874385949-cec80d549f67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwd3JpdGluZyUyMGNyZWF0aXZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTgyMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Content Marketing",
      date: "February 15, 2026",
      readTime: "10 min read",
      author: "Emily Rodriguez",
    },
    {
      title: "PPC vs SEO: Which Should Your Business Invest In?",
      excerpt: "The age-old debate. We break down the pros and cons of each and help you decide where to allocate your marketing budget.",
      image: "https://images.unsplash.com/photo-1730382624360-9cf5609c8364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMGNoYXJ0JTIwc3VjY2Vzc3xlbnwxfHx8fDE3NzE3OTEzMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Strategy",
      date: "February 12, 2026",
      readTime: "7 min read",
      author: "David Kim",
    },
    {
      title: "5 Common SEO Mistakes Small Businesses Make (And How to Fix Them)",
      excerpt: "Are you making these critical SEO errors? Learn how to identify and fix the most common mistakes that are holding your rankings back.",
      image: "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMGNvbGxhYm9yYXRpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "SEO Tips",
      date: "February 8, 2026",
      readTime: "6 min read",
      author: "Sarah Johnson",
    },
    {
      title: "Understanding Google Analytics 4: A Beginner's Guide",
      excerpt: "GA4 can be overwhelming. We simplify the platform and show you the key metrics every business owner should track.",
      image: "https://images.unsplash.com/photo-1743796055664-3473eedab36e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFyY2glMjBlbmdpbmUlMjBvcHRpbWl6YXRpb24lMjBsYXB0b3AlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Analytics",
      date: "February 5, 2026",
      readTime: "9 min read",
      author: "Michael Chen",
    },
    {
      title: "Link Building in 2026: Ethical Strategies That Actually Work",
      excerpt: "Forget shady link schemes. Discover white-hat link building tactics that will boost your authority without risking penalties.",
      image: "https://images.unsplash.com/photo-1758874385949-cec80d549f67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwd3JpdGluZyUyMGNyZWF0aXZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTgyMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Link Building",
      date: "February 1, 2026",
      readTime: "11 min read",
      author: "Emily Rodriguez",
    },
  ];

  const categories = [
    "All Posts",
    "Local SEO",
    "Technical SEO",
    "Content Marketing",
    "Web Development",
    "Strategy",
    "Analytics",
    "SEO Tips",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
              <TrendingUp className="h-4 w-4 text-orange-400" />
              <span className="text-sm text-orange-400">Digital Marketing Insights</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl mb-6 leading-tight">
              The tikiSEO{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Blog
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 leading-relaxed">
              Expert insights, actionable strategies, and the latest trends in SEO and digital marketing. We cut through the jargon to bring you guides that actually help your business grow.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-12 -mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-80 lg:h-auto">
                <ImageWithFallback
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6">
                  <span className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">
                    {featuredPost.category}
                  </span>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {featuredPost.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                </div>
                
                <h2 className="text-3xl md:text-4xl mb-4 leading-tight">
                  {featuredPost.title}
                </h2>
                
                <p className="text-lg text-slate-600 mb-6">
                  {featuredPost.excerpt}
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {featuredPost.author.charAt(0)}
                    </div>
                    <span className="text-sm text-slate-700">{featuredPost.author}</span>
                  </div>
                  
                  <button className="ml-auto inline-flex items-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-6 py-3 rounded-full hover:shadow-lg hover:shadow-orange-500/30 transition-all group">
                    Read Article
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category, index) => (
              <button
                key={index}
                className={`px-6 py-2 rounded-full transition-all ${
                  index === 0
                    ? "bg-gradient-to-r from-orange-600 to-amber-600 text-white shadow-lg shadow-orange-500/30"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-orange-300 hover:text-orange-600"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dynamicPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-800 px-3 py-1 rounded-full text-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-slate-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-xl mb-3 leading-tight group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {post.author.charAt(0)}
                      </div>
                      <span className="text-sm text-slate-700">{post.author}</span>
                    </div>
                    
                    <Link to={`/blog/${post.id}`} className="text-orange-600 hover:text-orange-700 transition-colors group/btn">
                      <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
            {blogPosts.map((post, index) => (
              <article
                key={index}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-56 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-slate-800 px-3 py-1 rounded-full text-sm">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-slate-600 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  
                  <h3 className="text-xl mb-3 leading-tight group-hover:text-orange-600 transition-colors">
                    {post.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        {post.author.charAt(0)}
                      </div>
                      <span className="text-sm text-slate-700">{post.author}</span>
                    </div>
                    
                    <Link to={`/blog/static-${index}`} className="text-orange-600 hover:text-orange-700 transition-colors group/btn">
                      <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="inline-flex items-center gap-2 bg-white border-2 border-slate-200 text-slate-700 px-8 py-4 rounded-full hover:border-orange-300 hover:text-orange-600 transition-all">
              Load More Articles
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl text-white mb-4">
            Stay Updated with SEO Insights
          </h2>
          <p className="text-lg text-slate-300 mb-8">
            Get weekly tips, guides, and industry news delivered straight to your inbox. No spam, just value.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-orange-500/30 transition-all whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          
          <p className="mt-4 text-sm text-slate-400">
            Join 2,000+ business owners getting smarter about SEO
          </p>
        </div>
      </section>
    </div>
  );
}