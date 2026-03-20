import parliament from '../assets/parliament.png'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  Globe, 
  Eye,
  Shield,
  Clock,
  Users,
  TrendingUp,
  Phone
} from 'lucide-react'
import SectionLabel from '@/components/ui-custom/SectionLabel'
import SectionTitle from '@/components/ui-custom/SectionTitle'
import ServiceCard from '@/components/ui-custom/ServiceCard'
import ValueCard from '@/components/ui-custom/ValueCard'
import TeamCard from '@/components/ui-custom/TeamCard'
import CategoryCard from '@/components/ui-custom/CategoryCard'
import FeatureCard from '@/components/ui-custom/FeatureCard'
import {
  quickLinks,
  factoryAuditServices,
  productServices,
  values,
  priorities,
  teamMembers,
  productCategories,
} from '@/data/content'

// Scroll reveal hook
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
  const { ref, isVisible } = useScrollReveal()
  
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-smooth ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
        transitionDelay: `${delay}ms`
      }}
    >
      {children}
    </div>
  )
}

export default function Home() {
  const [isHeroLoaded, setIsHeroLoaded] = useState(false)

  useEffect(() => {
    setIsHeroLoaded(true)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Parallax */}
        <div
          className="absolute inset-0"
        >
          <img src={parliament} alt="Parliament" className="absolute inset-0 w-full h-full object-cover" />
         {/* <div className="absolute inset-0 bg-gradient-to-r from-suvtex-charcoal/80 via-suvtex-charcoal/60 to-suvtex-charcoal/40"></div> */}
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-suvtex-orange/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-suvtex-gold/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 container-premium pt-32 pb-20">
          <div className="max-w-4xl">
            {/* Badge */}
            <div 
              className={`inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium mb-8 transition-all duration-700 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Shield className="w-4 h-4 text-suvtex-orange" />
              ISO Certified Inspection Services
            </div>

            {/* Headline */}
            <h1 
              className={`text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Welcome to{' '}
              <span className="text-gradient">SUVTEX</span>{' '}
              <span className="block mt-2">India Third Party Inspection Service</span>
            </h1>

            {/* Subtitle */}
            <p 
              className={`text-white/80 text-lg md:text-xl max-w-2xl mb-4 transition-all duration-700 delay-200 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Sustainable. Unbiased. Verified.
            </p>
            
            <p 
              className={`text-white/60 text-base max-w-xl mb-10 transition-all duration-700 delay-300 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              Your trusted partner for quality control and assurance across hardline and softline products.
            </p>

            {/* CTA Buttons */}
            <div 
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <Link to="/contact" className="btn-primary">
                Get Free Quote
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/services" className="btn-secondary border-white/30 text-black hover:bg-white hover:text-suvtex-charcoal">
                Explore Services
              </Link>
            </div>

            {/* Stats */}
            <div 
              className={`grid grid-cols-3 gap-8 mt-16 pt-8 border-t border-white/10 transition-all duration-700 delay-500 ${
                isHeroLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {[
                { value: '50+', label: 'Expert Inspectors' },
                { value: '10K+', label: 'Inspections Done' },
                { value: '99%', label: 'Client Satisfaction' },
              ].map((stat, index) => (
                <div key={index} className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-suvtex-orange">{stat.value}</div>
                  <div className="text-white/60 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About Us Intro Block */}
      <section className="section-padding bg-gradient-to-br from-suvtex-cream via-white to-suvtex-cream">
        <div className="container-premium">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto text-center">
              <SectionLabel text="About us" className="mb-6" />
              <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-suvtex-sand">
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Suvtex India is a <span className="text-suvtex-orange font-semibold">Reliable & independent</span> total quality control and assurance Third Party Inspection Service that assists exporters, retailers, brands and buyers conduct inspections of their hardline and Softline goods.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  We have just commenced the journey and have a long way to go. We invite you to be a part of this journey and help us navigate through the terrain more effectively through your continued feedback and support.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Quick Links Columns */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal>
            <div className="grid md:grid-cols-3 gap-8">
              {/* About Us Column */}
              <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-hover hover:border-suvtex-orange/20 border border-transparent transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white shadow-soft">
                    <Shield className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">ABOUT US</h3>
                </div>
                <ul className="space-y-4">
                  {quickLinks.aboutUs.map((item, index) => (
                    <li key={index}>
                      <Link
                        to="/about"
                        className="flex items-center gap-3 text-gray-600 hover:text-suvtex-orange transition-colors group/item"
                      >
                        <span className="w-2 h-2 rounded-full bg-suvtex-orange/30 group-hover/item:bg-suvtex-orange transition-colors"></span>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expert Team Column */}
              <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-hover hover:border-suvtex-orange/20 border border-transparent transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white shadow-soft">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">EXPERT TEAM</h3>
                </div>
                <ul className="space-y-4">
                  {quickLinks.expertTeam.map((item, index) => (
                    <li key={index}>
                      <Link
                        to="/expert-team"
                        className="flex items-center gap-3 text-gray-600 hover:text-suvtex-orange transition-colors group/item"
                      >
                        <span className="w-2 h-2 rounded-full bg-suvtex-orange/30 group-hover/item:bg-suvtex-orange transition-colors"></span>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expertise Column */}
              <div className="group bg-gray-50 rounded-2xl p-8 hover:bg-white hover:shadow-hover hover:border-suvtex-orange/20 border border-transparent transition-all duration-500">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white shadow-soft">
                    <Award className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">EXPERTISE</h3>
                </div>
                <ul className="space-y-4">
                  {quickLinks.expertise.map((item, index) => (
                    <li key={index}>
                      <Link
                        to="/products"
                        className="flex items-center gap-3 text-gray-600 hover:text-suvtex-orange transition-colors group/item"
                      >
                        <span className="w-2 h-2 rounded-full bg-suvtex-orange/30 group-hover/item:bg-suvtex-orange transition-colors"></span>
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About Suvtex Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <SectionLabel text="About Suvtex" className="mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Your Honest and Dynamic Quality Inspection Partner in <span className="text-suvtex-orange">India / Mumbai</span>
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  We offer 3rd Party inspection and audit services to assess product quality, ensuring adherence to international standards.
                </p>
                <p>
                  Our specialists provide tailored technical solutions for both hardline and Softline products, enhancing their quality and safety.
                </p>
                <p>
                  Specializing in various audits including Manufacturing, Social Compliance, Building Safety, Environmental, and Technical audits.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/about" className="btn-primary">
                  Read More
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-suvtex-orange/20 to-suvtex-gold/20 rounded-3xl blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop"
                  alt="Quality Inspection"
                  className="relative rounded-2xl shadow-premium w-full"
                />
                {/* Floating Card */}
                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl p-4 shadow-premium">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900">15+</div>
                      <div className="text-gray-500 text-sm">Years Experience</div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Our Services" className="mb-4" />
            <SectionTitle 
              title="Comprehensive Inspection Solutions" 
              subtitle="From factory audits to final product inspection, we cover every aspect of quality assurance"
              align="center"
            />
          </ScrollReveal>

          {/* Factory Audit Services */}
          <ScrollReveal delay={100}>
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="decorative-line"></div>
                <h3 className="text-2xl font-bold text-gray-900">Factory Audit Services</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {factoryAuditServices.map((service, index) => {
                  const Icon = service.icon; // Capitalize the icon component
                  return (
                    <ServiceCard
                      key={index}
                      title={service.title}
                      description={service.description}
                      icon={Icon} // pass the component itself
                    />
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Product Services */}
          <ScrollReveal delay={200}>
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="decorative-line"></div>
                <h3 className="text-2xl font-bold text-gray-900">Product Services</h3>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {productServices.slice(0, 4).map((service, index) => (
                  <ServiceCard
                    key={index}
                    title={service.title}
                    description={service.description}
                    icon={CheckCircle2} // pass the component itself
                  />
                ))}
              </div>
              <div className="mt-10 text-center">
                <Link to="/services" className="btn-secondary">
                  View All Services
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Product Categories */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Industries We Serve" className="mb-4" />
            <SectionTitle 
              title="Product Categories" 
              subtitle="Expert inspection services across diverse product categories"
              align="center"
            />
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {productCategories.map((category, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <CategoryCard
                  name={category.name}
                  image={category.image}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Our Values" className="mb-4" />
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Our values inspire us to work hard with honesty and also provide direction to move forward.
            </p>
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <ValueCard
                  title={value.title}
                  description={value.description}
                  index={index}
                />
              </ScrollReveal>
            ))}
          </div>

          {/* Vision & Mission */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <ScrollReveal>
              <div className="bg-gradient-to-br from-suvtex-charcoal to-suvtex-slate rounded-3xl p-8 md:p-10 text-white">
                <div className="w-14 h-14 rounded-xl bg-suvtex-orange/20 flex items-center justify-center mb-6">
                  <TrendingUp className="w-7 h-7 text-suvtex-orange" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-white/80 leading-relaxed">
                  To be the most sustainable, unbiased, verified reliable partner for quality assurance at the international level.
                </p>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={100}>
              <div className="bg-gradient-to-br from-suvtex-orange to-suvtex-gold rounded-3xl p-8 md:p-10 text-white">
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6">
                  <Clock className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-white/90 leading-relaxed">
                  Delivering best-in-class products and services at the most competitive prices to our customers, ensuring the highest level of customer satisfaction through timely delivery with zero defect shipments.
                </p>
              </div>
            </ScrollReveal>
          </div>

          {/* Priorities */}
          <ScrollReveal>
            <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Our Priorities</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {priorities.map((priority, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 bg-gray-50 rounded-xl p-5 hover:bg-white hover:shadow-soft hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-suvtex-orange/10 to-suvtex-gold/10 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-suvtex-orange" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{priority.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed">{priority.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-gradient-to-br from-suvtex-cream via-white to-suvtex-cream">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Why Us" className="mb-4" />
            <SectionTitle 
              title="Why Choose Suvtex India?" 
              align="center"
            />
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Expertise', description: 'Our team comprises seasoned professionals with in-depth knowledge of both hardline and Softline goods, ensuring a thorough and accurate assessment of your products.', icon: Award },
              { title: 'Services', description: 'From factory inspections and product testing to quality control and compliance checks, we offer a comprehensive suite of services designed to safeguard your brand reputation.', icon: CheckCircle2 },
              { title: 'Global Reach', description: 'Suvtex India operates on a global scale, providing inspection services across borders. We understand the complexities of international trade.', icon: Globe },
              { title: 'Transparency', description: 'We believe in transparent communication and provide detailed inspection reports that offer insights into the quality and compliance of your products.', icon: Eye },
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <FeatureCard
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Preview */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Our Team" className="mb-4" />
            <SectionTitle 
              title="Team Members" 
              align="center"
            />
          </ScrollReveal>
          
          <ScrollReveal delay={100}>
            <p className="text-gray-600 text-center max-w-3xl mx-auto mb-4">
              At Suvtex India, we're committed to delivering exceptional products. That's why we have a dedicated team of highly skilled technologists, each specializing in their field.
            </p>
            <p className="text-suvtex-orange font-medium text-center mb-12 text-lg">
              We are the eyes of our customers and it is our responsibility to take care of their products.
            </p>
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <TeamCard
                  title={member.title}
                  description={member.description}
                  image={`https://images.unsplash.com/photo-${[
                    '1581091226825-a6a2a5aee158',
                    '1589820296156-2454bbe6a8a0',
                    '1581092160562-40d3f9b7b74c',
                    '1581092335878-7765c39167f5'
                  ][index]}?w=400&h=300&fit=crop`}
                />
              </ScrollReveal>
            ))}
          </div>
          
          <ScrollReveal delay={400} className="mt-10 text-center">
            <Link to="/expert-team" className="btn-primary">
              View All Team Members
              <ArrowRight className="w-5 h-5" />
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-12 items-stretch">
            {/* Left Content */}
            <ScrollReveal>
              <div className="relative h-full min-h-[500px] rounded-3xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=800&h=1000&fit=crop"
                  alt="Contact Us"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-suvtex-charcoal/90 via-suvtex-charcoal/50 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-3xl font-bold text-white mb-4">Get In Touch</h3>
                  <p className="text-white/80 mb-6">
                    Have questions about our inspection services? We're here to help you ensure the highest quality standards for your products.
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-suvtex-orange flex items-center justify-center">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Call us at</p>
                      <p className="text-white font-semibold">+91 98765 43210</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Right Form */}
            <ScrollReveal delay={200}>
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-premium">
                <SectionLabel text="Contact Us" className="mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Send Us a Message</h3>
                <p className="text-gray-500 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
                
                <form className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name <span className="text-suvtex-orange">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. John"
                        className="input-premium"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name <span className="text-suvtex-orange">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Smith"
                        className="input-premium"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email <span className="text-suvtex-orange">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. john@example.com"
                      className="input-premium"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone <span className="text-suvtex-orange">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +00 0000000000"
                      className="input-premium"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Your message..."
                      className="input-premium resize-none"
                    ></textarea>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="consent"
                      className="mt-1 w-5 h-5 rounded border-gray-300 text-suvtex-orange focus:ring-suvtex-orange"
                    />
                    <label htmlFor="consent" className="text-sm text-gray-600">
                      I agree to receive emails from Suvtex about quality inspection services.
                    </label>
                  </div>
                  <button type="submit" className="btn-primary w-full justify-center">
                    Submit Message
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
