import { Search, BarChart3, PenTool, TrendingUp, Target, Shield, Users, Zap, ArrowRight, CheckCircle2, Code2 } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import WritingSkillsTabs from "../components/WritingSkillsTabs";
import SEO from "../components/SEO";
import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function Home() {
  const [formData, setFormData] = useState({ name: "", email: "", website: "", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const { error } = await supabase.from('contact_submissions').insert([formData]);
      
      if (!error) {
        await supabase.from('site_activities').insert([{
          action: `New contact form submission from ${formData.name}`
        }]);
        
        setSubmitted(true);
        setFormData({ name: "", email: "", website: "", message: "" });
      }
    } catch (err) {
      alert("Error submitting form. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const services = [
    {
      icon: Search,
      title: "SEO & Discovery",
      description: "Technical SEO, on-page optimization, and ethical link building to boost your rankings and visibility.",
      features: ["Technical SEO Audits", "Keyword Research", "Local SEO", "Link Building"],
    },
    {
      icon: Code2,
      title: "Website Development",
      description: "Custom website design and development with modern, responsive, and SEO-friendly code. Full-stack solutions from frontend to backend.",
      features: ["Frontend Development", "Backend Development", "Responsive Design", "E-commerce Solutions"],
    },
    {
      icon: PenTool,
      title: "Content Marketing",
      description: "Engaging, SEO-optimized content that ranks well and converts visitors into customers.",
      features: ["Blog Posts", "Website Copy", "Infographics", "Content Strategy"],
    },
    {
      icon: Target,
      title: "Conversion Rate Optimization",
      description: "Analyze and optimize your website to turn more visitors into leads and sales.",
      features: ["User Behavior Analysis", "A/B Testing", "Landing Page Optimization", "Form Optimization"],
    },
    {
      icon: TrendingUp,
      title: "PPC Management",
      description: "Strategic Google Ads and social media advertising for immediate traffic and leads.",
      features: ["Google Ads", "Social Media Ads", "Campaign Optimization", "ROI Tracking"],
    },
  ];

  const values = [
    {
      icon: BarChart3,
      title: "Guidance, Not Guesswork",
      description: "Every decision is backed by data and analytics. We guide you with clear, measurable insights.",
    },
    {
      icon: Shield,
      title: "Transparency is Our Torch",
      description: "No hidden fees or black-box tactics. We're completely open about our strategies and results.",
    },
    {
      icon: Users,
      title: "Partnership Over Vendor",
      description: "Your success is our success. We're an extension of your team, not just another agency.",
    },
  ];

  return (
    <div>
      <SEO />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk1MDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI4YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAzMmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                <Zap className="h-4 w-4 text-orange-400" />
                <span className="text-sm text-orange-400">Your Trusted Digital Guide</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 leading-tight">
                Illuminate Your Path to{" "}
                <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Online Success
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                We're tikiSEO — your beacon in the digital landscape. We help local businesses navigate the complex world of SEO with transparency, data-driven strategies, and a jargon-free approach.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-orange-500/30 transition-all group"
                >
                  Get Your Free SEO Audit
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all"
                >
                  Explore Services
                </a>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-8">
                <div>
                  <div className="text-3xl font-bold text-orange-400 mb-1">150+</div>
                  <div className="text-sm text-slate-400">Happy Clients</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-400 mb-1">300%</div>
                  <div className="text-sm text-slate-400">Avg. Traffic Growth</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-orange-400 mb-1">5 Years</div>
                  <div className="text-sm text-slate-400">Experience</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-amber-500/20 rounded-3xl blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1657072267150-8147a00d6f5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHRpa2klMjB0b3JjaCUyMGJlYWNoJTIwc3Vuc2V0fGVufDF8fHx8MTc3MTgyMzI4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tiki torch representing guidance"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
              <span className="text-sm text-orange-600">Full-Funnel Approach</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              Our Services
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              From building your website to driving traffic and conversions, we offer complete digital solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className={`group relative bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 border border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all duration-300 ${
                  index === 0 || index === 1 ? 'md:col-span-1 lg:col-span-1' : ''
                }`}
              >
                <div className="absolute top-8 right-8 text-orange-500/10 group-hover:text-orange-500/20 transition-colors">
                  <service.icon className="h-24 w-24" />
                </div>
                
                <div className="relative">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-14 h-14 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="h-7 w-7 text-white" />
                  </div>
                  
                  <h3 className="text-2xl mb-3">{service.title}</h3>
                  <p className="text-slate-600 mb-6">{service.description}</p>
                  
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-orange-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Writing Skills Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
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

      {/* Values Section */}
      <section id="about" className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
                <span className="text-sm text-orange-600">Our Core Values</span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-6">
                Why Choose tikiSEO?
              </h2>
              <p className="text-xl text-slate-600 mb-8">
                We're not just another agency. We're your trusted partner in navigating the digital landscape with honesty and expertise.
              </p>
              
              <div className="space-y-6">
                {values.map((value, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                      <value.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl mb-2">{value.title}</h3>
                      <p className="text-slate-600">{value.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMGNvbGxhYm9yYXRpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="rounded-2xl shadow-lg h-64 object-cover"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1743796055664-3473eedab36e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFyY2glMjBlbmdpbmUlMjBvcHRpbWl6YXRpb24lMjBsYXB0b3AlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Analytics and SEO"
                className="rounded-2xl shadow-lg h-64 object-cover mt-8"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1730382624360-9cf5609c8364?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGdyb3d0aCUyMGNoYXJ0JTIwc3VjY2Vzc3xlbnwxfHx8fDE3NzE3OTEzMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Business growth"
                className="rounded-2xl shadow-lg h-64 object-cover mt-8"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1610320022580-5295faad847c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2NhbCUyMGJ1c2luZXNzJTIwc3RvcmVmcm9udCUyMHNtYWxsfGVufDF8fHx8MTc3MTgyMzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Local business"
                className="rounded-2xl shadow-lg h-64 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZjk1MDAiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00em0wIDI4YzAtMi4yMSAxLjc5LTQgNC00czQgMS43OSA0IDQtMS43OSA0LTQgNC00LTEuNzktNC00ek0xMiAzMmMwLTIuMjEgMS43OS00IDQtNHM0IDEuNzkgNCA0LTEuNzkgNC00IDQtNC0xLjc5LTQtNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl mb-6">
            Ready to Illuminate Your Online Presence?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Let's start with a free SEO audit. We'll analyze your website and provide clear, actionable insights to boost your rankings.
          </p>
          
          <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            {submitted && (
              <div className="mb-4 p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-100">
                Thank you! We'll get back to you within 24 hours.
              </div>
            )}
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <input
                type="url"
                placeholder="Your Website URL"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <textarea
                placeholder="Tell us about your business and goals"
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
                className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
              ></textarea>
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-4 rounded-xl hover:shadow-xl hover:shadow-orange-500/30 transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
              >
                {submitting ? "Sending..." : "Get Your Free Audit"}
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            No credit card required. We'll get back to you within 24 hours.
          </p>
        </div>
      </section>
    </div>
  );
}