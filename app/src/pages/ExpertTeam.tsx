import { useEffect, useRef, useState } from 'react'
import { Users, Award, GraduationCap, Wrench, FlaskConical, CheckCircle2 } from 'lucide-react'
import SectionLabel from '@/components/ui-custom/SectionLabel'
import SectionTitle from '@/components/ui-custom/SectionTitle'
import TeamCard from '@/components/ui-custom/TeamCard'
import { teamMembers } from '@/data/content'

function ScrollReveal({ children, className = '', delay = 0 }: { children: React.ReactNode, className?: string, delay?: number }) {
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
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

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

export default function ExpertTeam() {
  const extendedTeamMembers = [
    ...teamMembers,
    {
      title: 'Non-Stick Ware Technologists',
      description: 'Our non-stick ware experts ensure the quality and safety of cookware products, testing for durability and performance.',
    },
    {
      title: 'Footwear Technologists',
      description: 'Specialists in footwear quality assessment, ensuring comfort, durability, and compliance with international standards.',
    },
    {
      title: 'Home Textile Technologists',
      description: 'Experts in home textile products including bedding, curtains, and towels, ensuring quality and safety standards.',
    },
    {
      title: 'Toy Safety Technologists',
      description: 'Dedicated to ensuring toy safety compliance, testing for hazards and adherence to international safety regulations.',
    },
  ]

  const expertiseAreas = [
    {
      title: 'Textile Technology',
      description: 'Comprehensive knowledge of fabric types, weaving techniques, dyeing processes, and quality assessment methods.',
      icon: FlaskConical,
    },
    {
      title: 'Leather Technology',
      description: 'Expertise in leather processing, tanning, finishing, and quality evaluation for various leather products.',
      icon: Award,
    },
    {
      title: 'Plastics & Polymers',
      description: 'Understanding of plastic materials, molding processes, and quality testing for plastic products.',
      icon: Wrench,
    },
    {
      title: 'Metal & Utensils',
      description: 'Knowledge of metal properties, manufacturing processes, and quality standards for utensils and hardware.',
      icon: Wrench,
    },
    {
      title: 'Quality Management',
      description: 'Implementation of quality management systems and international standards compliance.',
      icon: Award,
    },
    {
      title: 'Compliance & Standards',
      description: 'Expertise in international quality standards, regulations, and compliance requirements.',
      icon: GraduationCap,
    },
  ]

  return (
    <div className="min-h-screen pt-16 pb-8">
      {/* Hero Banner */}
      <section className="relative h-[300px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1920&h=600&fit=crop')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-suvtex-charcoal/90 via-suvtex-charcoal/70 to-transparent"></div>
        </div>
        <div className="relative z-10 container-premium text-center">
          <SectionLabel text="Our People" variant="light" className="mb-6" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Expert <span className="text-gradient">Team</span>
          </h1>
          <p className="text-white/70 max-w-2xl mx-auto">
            Meet our team of highly skilled technologists dedicated to ensuring quality
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal className="max-w-4xl mx-auto text-center">
            <SectionLabel text="Our Team" className="mb-6" />
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              At Suvtex India, we're committed to delivering exceptional products. That's why we have a dedicated team of highly skilled technologists, each specializing in their field. From textiles to leather, plastics to metals, and footwear, our experts bring a wealth of knowledge and experience to ensure the quality and performance of everything we create.
            </p>
            <p className="text-suvtex-orange font-medium text-xl">
              We are the eyes of our customers and it is our responsibility to take care of their products.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Team Stats */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-premium">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, label: 'Team Members', value: '50+' },
              { icon: Award, label: 'Years Experience', value: '15+' },
              { icon: GraduationCap, label: 'Certified Experts', value: '100%' },
              { icon: Wrench, label: 'Specializations', value: '12+' },
            ].map((stat, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-white rounded-2xl p-8 text-center border border-gray-100 hover:border-suvtex-orange/30 hover:shadow-soft hover:-translate-y-1 transition-all duration-500 group">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-suvtex-orange/10 to-suvtex-gold/10 flex items-center justify-center mx-auto mb-4 group-hover:from-suvtex-orange group-hover:to-suvtex-gold transition-all duration-500">
                    <stat.icon className="w-8 h-8 text-suvtex-orange group-hover:text-white transition-colors" />
                  </div>
                  <div className="text-4xl font-bold text-gray-900 mb-1">{stat.value}</div>
                  <div className="text-gray-500">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Specialists" className="mb-4" />
            <SectionTitle title="Our Technologists" align="center" />
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {extendedTeamMembers.map((member, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <TeamCard
                  title={member.title}
                  description={member.description}
                  image={`https://images.unsplash.com/photo-${[
                    '1581091226825-a6a2a5aee158',
                    '1589820296156-2454bbe6a8a0',
                    '1581092160562-40d3f9b7b74c',
                    '1581092335878-7765c39167f5',
                    '1581092911464-56a3c7c5729d',
                    '1581093450022-7b0e1c7c0b4a',
                    '1581093578432-7e5f3c8d9e0a',
                    '1581093719463-8e5f4c8d9e0a',
                  ][index]}?w=400&h=300&fit=crop`}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Expertise Areas */}
      <section className="section-padding bg-gradient-to-br from-suvtex-cream via-white to-suvtex-cream">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Capabilities" className="mb-4" />
            <SectionTitle title="Areas of Expertise" align="center" />
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {expertiseAreas.map((area, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-white rounded-2xl p-8 border border-gray-100 hover:border-suvtex-orange/30 hover:shadow-soft hover:-translate-y-1 transition-all duration-500 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-suvtex-orange/10 to-suvtex-gold/10 flex items-center justify-center mb-6 group-hover:from-suvtex-orange group-hover:to-suvtex-gold transition-all duration-500">
                    <area.icon className="w-7 h-7 text-suvtex-orange group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-suvtex-orange transition-colors">{area.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{area.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-suvtex-charcoal text-white">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-12">
            <SectionLabel text="Credentials" variant="light" className="mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold">Professional Certifications</h2>
          </ScrollReveal>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'ISO 9001 Certified',
              'ISO 14001 Certified',
              'SA 8000 Compliant',
              'BSCI Approved',
            ].map((cert, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="flex items-center gap-4 bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="w-8 h-8 text-suvtex-orange flex-shrink-0" />
                  <span className="font-medium">{cert}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
