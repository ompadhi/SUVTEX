// ValueCard component

interface ValueCardProps {
  title: string
  description: string
  index?: number
  className?: string
}

export default function ValueCard({ 
  title, 
  description, 
  index = 0,
  className = '' 
}: ValueCardProps) {
  return (
    <div
      className={`group relative bg-white rounded-2xl p-6 lg:p-8 border border-gray-100 overflow-hidden transition-all duration-500 hover:shadow-hover hover:border-suvtex-orange/20 hover:-translate-y-1 ${className}`}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-suvtex-orange/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      {/* Content */}
      <div className="relative z-10">
        {/* Number Badge */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-suvtex-orange to-suvtex-gold flex items-center justify-center text-white font-bold text-sm shadow-soft">
            {String(index + 1).padStart(2, '0')}
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-suvtex-orange/30 to-transparent"></div>
        </div>
        
        {/* Title */}
        <h3 className="text-xl font-semibold text-gray-900 mb-4 group-hover:text-suvtex-orange transition-colors duration-300">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm leading-relaxed">
          {description}
        </p>
      </div>
      
      {/* Side Accent */}
      <div className="absolute left-0 top-0 w-1 h-0 bg-gradient-to-b from-suvtex-orange to-suvtex-gold group-hover:h-full transition-all duration-500"></div>
    </div>
  )
}
