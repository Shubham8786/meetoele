interface PageHeroProps {
  title: string
  subtitle?: string
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section
      className="pt-40 pb-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 100%)' }}
    >
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-[80px]" style={{ background: '#0077CC' }} />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-15 blur-[80px]" style={{ background: '#22C55E' }} />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #0077CC 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      <div className="container mx-auto px-6 relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-5" style={{ color: '#0F172A' }}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg max-w-2xl leading-relaxed" style={{ color: '#475569' }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
