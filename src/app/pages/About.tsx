import { BarChart3, Shield, Users, Flame, Target, Award, Heart, Zap } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";

export default function About() {
  const values = [
    {
      icon: BarChart3,
      title: "Guidance, Not Guesswork",
      description: "Every decision is backed by data and analytics. We guide you with clear, measurable insights, not hunches or vague promises."
    },
    {
      icon: Shield,
      title: "Transparency is Our Torch",
      description: "No hidden fees or black-box tactics. We're completely open about our strategies, pricing, and results. You'll always know exactly what we're doing and why."
    },
    {
      icon: Users,
      title: "Partnership Over Vendor",
      description: "Your success is our success. We're an extension of your team, not just another agency. We only win when you win."
    },
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "Founder & SEO Strategist",
      bio: "10+ years of experience helping local businesses dominate their markets through data-driven SEO.",
      initial: "S"
    },
    {
      name: "Michael Chen",
      role: "Technical SEO & Web Developer",
      bio: "Full-stack developer specializing in building lightning-fast, SEO-optimized websites.",
      initial: "M"
    },
    {
      name: "Emily Rodriguez",
      role: "Content Marketing Lead",
      bio: "Award-winning content strategist who creates content that ranks and converts.",
      initial: "E"
    },
    {
      name: "David Kim",
      role: "PPC & Analytics Specialist",
      bio: "Data analyst who maximizes ROI through strategic paid advertising campaigns.",
      initial: "D"
    },
  ];

  const stats = [
    { number: "150+", label: "Happy Clients" },
    { number: "300%", label: "Avg. Traffic Growth" },
    { number: "5 Years", label: "Industry Experience" },
    { number: "98%", label: "Client Retention" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-full px-4 py-2 mb-6">
                <Heart className="h-4 w-4 text-orange-400" />
                <span className="text-sm text-orange-400">Our Story</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl mb-6 leading-tight">
                Your Trusted{" "}
                <span className="bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent">
                  Digital Guide
                </span>
              </h1>
              
              <p className="text-xl text-slate-300 leading-relaxed mb-6">
                We're tikiSEO — named to evoke the spirit of guidance and discovery. Like a beacon lighting the path, we help small and medium-sized businesses navigate the complex digital landscape with clarity and confidence.
              </p>

              <p className="text-lg text-slate-400 leading-relaxed">
                Founded on the belief that digital marketing should be transparent, data-driven, and jargon-free, we've helped over 150 businesses achieve sustainable online growth.
              </p>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-amber-500/20 rounded-3xl blur-3xl"></div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1657072267150-8147a00d6f5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMHRpa2klMjB0b3JjaCUyMGJlYWNoJTIwc3Vuc2V0fGVufDF8fHx8MTc3MTgyMzI4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Tiki torch - our beacon of guidance"
                className="relative rounded-3xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white -mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl shadow-2xl p-12">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                  <div className="text-orange-100">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-white rounded-2xl p-10 border-2 border-slate-200 hover:border-orange-300 transition-all">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl mb-4">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To illuminate the path to online success for local businesses by providing honest, results-driven digital marketing that builds lasting authority and drives measurable growth.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-10 border-2 border-slate-200 hover:border-orange-300 transition-all">
              <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl mb-4">Our Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                To be the most trusted "guide" in the digital world, known for turning complex algorithms into simple, profitable results for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
              <span className="text-sm text-orange-600">What We Stand For</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              These principles guide everything we do, from client relationships to campaign execution
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-white to-slate-50 rounded-2xl p-8 border-2 border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all"
              >
                <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                  <value.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="text-2xl mb-4">{value.title}</h3>
                <p className="text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
              <span className="text-sm text-orange-600">Meet the Guides</span>
            </div>
            <h2 className="text-4xl md:text-5xl mb-4">
              Our Team
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Experienced professionals passionate about helping your business succeed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden border-2 border-slate-200 hover:border-orange-300 hover:shadow-xl transition-all group"
              >
                <div className="bg-gradient-to-br from-orange-500 to-amber-500 h-48 flex items-center justify-center">
                  <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full border-4 border-white/30 flex items-center justify-center text-6xl font-bold text-white">
                    {member.initial}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl mb-1">{member.name}</h3>
                  <p className="text-orange-600 mb-3">{member.role}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="grid grid-cols-2 gap-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758873271824-a3216c80d1ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwdGVhbSUyMGNvbGxhYm9yYXRpb24lMjBvZmZpY2V8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Team collaboration"
                className="rounded-2xl shadow-lg h-64 object-cover"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1743796055664-3473eedab36e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFyY2glMjBlbmdpbmUlMjBvcHRpbWl6YXRpb24lMjBsYXB0b3AlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzcxODIzMjg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Analytics"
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

            <div>
              <div className="inline-flex items-center gap-2 bg-orange-50 border border-orange-100 rounded-full px-4 py-2 mb-4">
                <span className="text-sm text-orange-600">The tikiSEO Difference</span>
              </div>
              <h2 className="text-4xl md:text-5xl mb-6">
                Why Businesses Choose Us
              </h2>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Award className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Boutique Agency Experience</h3>
                    <p className="text-slate-600">We offer the expertise of a large agency with the personalized attention of a freelancer. You're never just a number.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Ethical, White-Hat Tactics</h3>
                    <p className="text-slate-600">No shady tricks or shortcuts. We build sustainable growth that won't get penalized by search engines.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="bg-gradient-to-br from-orange-500 to-amber-500 w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Flame className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Proven Track Record</h3>
                    <p className="text-slate-600">150+ businesses have trusted us to grow their online presence. Our results speak for themselves.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Flame className="h-12 w-12 text-orange-400" />
          </div>
          <h2 className="text-4xl md:text-5xl mb-6">
            Let's Light the Path Together
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Ready to work with a team that truly cares about your success? Let's start with a free consultation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/#contact"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-orange-600 to-amber-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-orange-500/30 transition-all"
            >
              Get Your Free Audit
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full hover:bg-white/20 transition-all"
            >
              View Our Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
