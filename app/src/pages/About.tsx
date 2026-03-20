import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, TrendingUp, Target, Award } from 'lucide-react'
import SectionLabel from '@/components/ui-custom/SectionLabel'
import SectionTitle from '@/components/ui-custom/SectionTitle'
import { hardlineProducts, softlineProducts } from '@/data/content'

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

export default function About() {
  return (
    <div className="min-h-screen pt-16 pb-8">
      {/* Hero Banner */}
      <section className="relative h-[300px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-110"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&h=600&fit=crop')`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-suvtex-charcoal/90 via-suvtex-charcoal/70 to-transparent"></div>
        </div>
        <div className="relative z-10 container-premium text-center">
          <SectionLabel text="About Us" variant="light" className="mb-6" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            About <span className="text-gradient">Suvtex India</span>
          </h1>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">
            Your trusted partner for quality inspection and assurance services
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-xl text-gray-900 font-medium">
                  Suvtex is an honestly and youthful quality inspection service of India.
                </p>
                <p>
                  We provide Third Party inspection and audit services to help clients, retailers, trading partners, importers and manufacturers to assess product quality conforming to the internationally accepted standards.
                </p>
                <p>
                  If you want hardline or Softline inspection, our specialist will provide technical solutions to make your product more effective in quality and safety.
                </p>
                <p>
                  We specialize in providing audit services for all types of Apparel, Fabrics, Garments, Leather Jackets, Home Textiles, Fashion accessories, Foot Wear, Leather, Furniture, Stationery & Toys.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <Link to="/services" className="btn-primary">
                    Our Services
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link to="/contact" className="btn-secondary">
                    Contact Us
                  </Link>
                </div>
              </div>
            </ScrollReveal>
            
            <ScrollReveal delay={200}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-suvtex-orange/20 to-suvtex-gold/20 rounded-3xl blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=800&h=600&fit=crop"
                  alt="About Suvtex"
                  className="relative rounded-2xl shadow-premium w-full"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
        <div className="container-premium">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: CheckCircle2,
                title: 'Quality Assurance',
                description: 'The Suvtex Technicians all have a manufacturing background & they have technical solutions. The Suvtex ensure the quality, safety and sustainability of your products.',
              },
              {
                icon: Award,
                title: 'Professional Standards',
                description: 'The Suvtex staff members maintain integrity, professional competence, confidentiality, professional behaviour, and high ethical standards in their day-to-day business activities.',
              },
              {
                icon: TrendingUp,
                title: 'Comprehensive Services',
                description: 'We offer you comprehensive services for a wide range of consumer goods including hardline and Softline goods inspected as per legal metrology rules & regulations.',
              },
            ].map((feature, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <div className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-hover hover:-translate-y-1 transition-all duration-500 border border-gray-100">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-suvtex-orange/10 to-suvtex-gold/10 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-suvtex-orange" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* More Content */}
      <section className="section-padding bg-white">
        <div className="container-premium">
          <ScrollReveal>
            <div className="max-w-4xl mx-auto space-y-6 text-gray-600 leading-relaxed">
              <p>
                Your product quality inspection is conducted with international standard inspection protocols. Our technical experts and inspectors are certified and trained according to industry-leading international standards.
              </p>
              <p>
                We are a team of technically qualified and trained technologists which provide multiple inspection services of Softline Goods and Hardline Goods to our Clients.
              </p>
              <p>
                The Aim of our company is to provide their customers with high-quality services, accurate results in time and expert advice by our highly qualified staff. Suvtex Office in India Mumbai is managed by a highly qualified team of quality management and manufacturing experts.
              </p>
              <p className="text-suvtex-orange font-medium">
                Women's wear, menswear, kids wear, footwear, lingerie, cosmetic, perfumes, accessories and home furniture.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Hardlines Section */}
      <section className="section-padding bg-suvtex-charcoal text-white">
        <div className="container-premium">
          <ScrollReveal>
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <SectionLabel text="Product Category" variant="light" className="mb-6" />
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  Hardlines <span className="text-suvtex-orange">Inspection</span>
                </h2>
                <p className="text-white/70 leading-relaxed mb-8">
                  Our hardline inspection services cover a comprehensive range of products including kitchenware, furniture, jewelry, sporting goods, household items, and more. We ensure that every product meets the highest quality standards and complies with international regulations.
                </p>
                <div className="flex flex-wrap gap-4">
                  {['Kitchenware', 'Furniture', 'Jewelry', 'Sporting Goods'].map((item, index) => (
                    <span key={index} className="px-4 py-2 bg-white/10 rounded-full text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="absolute -inset-4 bg-suvtex-orange/20 rounded-3xl blur-2xl"></div>
                <img
                  src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&h=600&fit=crop"
                  alt="Hardline Products"
                  className="relative rounded-2xl shadow-premium w-full"
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Products Section */}
      <section className="section-padding bg-gradient-to-br from-suvtex-cream via-white to-suvtex-cream">
        <div className="container-premium">
          <ScrollReveal className="text-center mb-16">
            <SectionLabel text="Products" className="mb-4" />
            <SectionTitle title="Our Products" align="center" />
          </ScrollReveal>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Hardline Products */}
            <ScrollReveal>
              <div className="bg-white rounded-3xl p-8 shadow-soft border border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white shadow-soft">
                    <Target className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Hardline Products</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {hardlineProducts.slice(0, 12).map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-gray-600 hover:text-suvtex-orange transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-suvtex-orange flex-shrink-0" />
                      <span className="text-sm">{product}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <Link to="/products" className="text-suvtex-orange font-medium hover:underline inline-flex items-center gap-2">
                    View All Products
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>

            {/* Softline Products */}
            <ScrollReveal delay={100}>
              <div className="bg-white rounded-3xl p-8 shadow-soft border border-gray-100">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white shadow-soft">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">Softline Products</h3>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {softlineProducts.map((product, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 text-gray-600 hover:text-suvtex-orange transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-suvtex-orange flex-shrink-0" />
                      <span className="text-sm">{product}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <Link to="/products" className="text-suvtex-orange font-medium hover:underline inline-flex items-center gap-2">
                    View All Products
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
