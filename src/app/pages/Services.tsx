import { Search, Code2, PenTool, Target, TrendingUp, CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";
import WritingSkillsTabs from "../components/WritingSkillsTabs";
import SEO from "../components/SEO";

export default function Services() {
  const services = [
    {
      icon: Search,
      title: "SEO & Discovery",
      description: "Technical SEO, on-page optimization, and ethical link building to boost your rankings and visibility.",
      features: [
        "Technical SEO Audits",
        "Keyword Research & Strategy",
        "Local SEO Optimization",
        "Ethical Link Building",
        "On-Page Optimization",
        "Site Structure & Navigation"
      ],
      benefits: "Increase organic traffic by 200-400% and dominate local search results."
    },
    {
      icon: Code2,
      title: "Website Development",
      description: "Custom website design and development with modern, responsive, and SEO-friendly code. Full-stack solutions from frontend to backend.",
      features: [
        "Frontend Development (React, Vue, etc.)",
        "Backend Development (Node.js, Python, etc.)",
        "Responsive Design",
        "E-commerce Solutions",
        "Custom Web Applications",
        "Database Design & Integration"
      ],
      benefits: "Get a lightning-fast, SEO-optimized website that converts visitors into customers."
    },
    {
      icon: PenTool,
      title: "Content Marketing",
      description: "Engaging, SEO-optimized content that ranks well and converts visitors into customers.",
      features: [
        "Blog Post Writing",
        "Website Copywriting",
        "Infographics & Visual Content",
        "Content Strategy & Planning",
        "Editorial Calendar Management",
        "Content Optimization"
      ],
      benefits: "Build authority in your industry and attract qualified leads through valuable content."
    },
    {
      icon: Target,
      title: "Conversion Rate Optimization",
      description: "Analyze and optimize your website to turn more visitors into leads and sales.",
      features: [
        "User Behavior Analysis",
        "A/B Testing & Experimentation",
        "Landing Page Optimization",
        "Form & CTA Optimization",
        "Heatmap Analysis",
        "User Journey Mapping"
      ],
      benefits: "Double your conversion rates and maximize ROI from your existing traffic."
    },
    {
      icon: TrendingUp,
      title: "PPC Management",
      description: "Strategic Google Ads and social media advertising for immediate traffic and leads.",
      features: [
        "Google Ads Management",
        "Social Media Advertising",
        "Campaign Strategy & Setup",
        "Bid Management & Optimization",
        "Ad Copywriting & Testing",
        "ROI Tracking & Reporting"
      ],
      benefits: "Get immediate qualified traffic while your SEO efforts build long-term results."
    },
  ];

  const process = [
    {
      step: "01",
      title: "Discovery & Audit",
      description: "We analyze your current digital presence, competitors, and goals to create a data-driven strategy."
    },
    {
      step: "02",
      title: "Strategy Development",
      description: "We craft a custom roadmap tailored to your business objectives and target audience."
    },
    {
      step: "03",
      title: "Implementation",
      description: "Our team executes the strategy with precision, transparency, and regular communication."
    },
    {
      step: "04",
      title: "Monitor & Optimize",
      description: "We continuously track performance and optimize to ensure maximum ROI and growth."
    },
  ];

  return (
    <div className="min-h-screen">
      <SEO
        title="Our Services - tikiSEO | SEO, Web Development & Digital Marketing"
        description="Full-stack digital solutions: SEO optimization, custom web development, content marketing, PPC management, and conversion rate optimization."
      />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
              <Zap className="h-4 w-4 text-orange-400" />
              <span className="text-sm text-orange-400">Full-Stack Digital Solutions</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl mb-6 leading-tight">
              Services That Drive{" "}
              <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                Real Results
              </span>
            </h1>
            
            <p className="text-xl text-slate-300 leading-relaxed">
              From building your website to driving traffic and conversions, we offer complete digital solutions designed to help your business thrive online.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">
              Our Services
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Each service is designed to work together, creating a comprehensive digital marketing ecosystem for your business
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                    <service.icon className="h-8 w-8 text-white" />
                  </div>
                  
                  <h3 className="text-3xl md:text-4xl mb-4">{service.title}</h3>
                  <p className="text-lg text-slate-600 mb-6">{service.description}</p>
                  
                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-6 mb-6">
                    <p className="text-orange-900">
                      <strong>Key Benefit: </strong>{service.benefits}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="h-5 w-5 text-orange-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-amber-500/20 rounded-3xl blur-3xl"></div>
                    <ImageWithFallback
                      src={
                        index === 0
                          ? "https://images.unsplash.com/photo-1743796055664-3473eedab36e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFyY2glMjBlbmdpbmUlMjBvcHRpbWl6YXRpb24lMjBsYXB0b3AlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          : index === 1
                          ? "https://images.unsplash.com/photo-1593720213681-e9a8778330a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGluZyUyMHByb2dyYW1tZXJ8ZW58MXx8fHwxNzcxODIzNjU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          : index === 2
                          ? "https://images.unsplash.com/photo-1758874385949-cec80d549f67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW50JTIwd3JpdGluZyUyMGNyZWF0aXZlJTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTgyMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          : index === 3
                          ? "https://images.unsplash.com/photo-1730382624360-9cf5609c8364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMGNoYXJ0JTIwc3VjY2Vzc3xlbnwxfHx8fDE3NzE3OTEzMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                          : "https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMGNvbGxhYm9yYXRpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      }
                      alt={service.title}
                      className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
              <span className="text-sm text-orange-600">Our Methodology</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              How We Work
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              A proven process that delivers consistent, measurable results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-2xl p-8 border-2 border-slate-200 hover:border-orange-300 transition-all h-full">
                  <div className="text-6xl font-bold text-orange-500/20 mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-orange-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writing Skills Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
              <span className="text-sm text-orange-600">Professional Writing Services</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              Writing Skills & Opportunities
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Explore different types of professional writing services and their earning potential
            </p>
          </div>
          <WritingSkillsTabs />
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-6">
            Ready to Grow Your Business?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's discuss which services are right for your business. Get a free consultation and SEO audit.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-orange-500/30 transition-all group"
            >
              Get Your Free Audit
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all"
            >
              Read Our Blog
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
