import { useState, useEffect, useRef } from 'react';

export default function ShiftSectionV2() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const [activePillar, setActivePillar] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const sectionHeight = rect.height;
      
      // Check if section is in view
      if (rect.top < windowHeight && rect.bottom > 0) {
        setIsInView(true);
        
        // Calculate scroll progress through the section (0 to 1)
        const scrolled = Math.max(0, Math.min(1, (windowHeight - rect.top) / (windowHeight + sectionHeight)));
        setScrollProgress(scrolled);

        // Activate pillars based on scroll progress (earlier triggers)
        if (scrolled > 0.1) setActivePillar(0);
        if (scrolled > 0.2) setActivePillar(1);
        if (scrolled > 0.3) setActivePillar(2);
        if (scrolled > 0.4) setActivePillar(3);
      } else {
        setIsInView(false);
        setActivePillar(null);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const pillars = [
    {
      imagePath: '/images/pillars/spirit.jpeg',
      title: 'SPIRIT',
      subtitle: 'The Foundation',
      description: 'God leads, you follow',
      detail: 'Connect with divine order and gratitude. Your spirit is the compass that guides everything else.',
      color: 'from-yellow-400 to-amber-500'
    },
    {
      imagePath: '/images/pillars/mind.jpeg',
      title: 'MIND',
      subtitle: 'The Command Center',
      description: 'Your thoughts obey your mission',
      detail: 'Reprogram your mind and inner dialogue. Mental discipline creates unstoppable momentum.',
      color: 'from-amber-400 to-yellow-500'
    },
    {
      imagePath: '/images/pillars/body.jpeg',
      title: 'BODY',
      subtitle: 'The Temple',
      description: 'Discipline becomes worship',
      detail: 'Train your body as an act of faith. Physical strength mirrors spiritual strength.',
      color: 'from-yellow-500 to-amber-600'
    },
    {
      imagePath: '/images/pillars/mission.jpeg',
      title: 'MISSION',
      subtitle: 'The Purpose',
      description: 'You rise so others can rise',
      detail: 'Align your calling with action. Your mission becomes your legacy.',
      color: 'from-amber-500 to-yellow-600'
    }
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 md:py-32 lg:py-40 px-4 md:px-6 lg:px-8 overflow-hidden" 
      id="shift"
    >
      {/* Background with Parallax */}
      <div 
        className="absolute inset-0"
        style={{
          transform: `translateY(${scrollProgress * 50}px)`
        }}
      >
        <img 
          src="/images/divine-hero-5.jpeg" 
          alt="" 
          className="w-full h-full object-cover scale-105"
        />
        {/* Multi-layer dark overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
        <div 
          className="absolute inset-0 bg-black/40 transition-opacity duration-1000"
          style={{
            opacity: 0.3 + (scrollProgress * 0.3)
          }}
        />
        {/* Vignette effect */}
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/60" />
      </div>


      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400/40 rounded-full"
            style={{
              left: `${10 + Math.random() * 80}%`,
              top: `${10 + Math.random() * 80}%`,
              animation: `float ${15 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
              opacity: isInView ? 0.6 : 0,
              transition: 'opacity 2s'
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-24 lg:mb-32 space-y-4 md:space-y-6">
          <h2 
            className="font-display text-4xl md:text-6xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 transition-all duration-1000 px-4"
            style={{ 
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              textShadow: '0 0 60px rgba(250, 204, 21, 0.3)'
            }}
          >
            The Shift
          </h2>

          <h3 
            className="text-2xl md:text-3xl lg:text-5xl font-bold text-white transition-all duration-1000 px-4"
            style={{ 
              opacity: isInView ? 1 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '200ms'
            }}
          >
            You're not lazy. You're misaligned.
          </h3>

          <p 
            className="text-base md:text-lg lg:text-xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed transition-all duration-1000 px-4"
            style={{ 
              opacity: isInView ? 0.9 : 0,
              transform: isInView ? 'translateY(0)' : 'translateY(20px)',
              transitionDelay: '400ms'
            }}
          >
            Before your habits change, your identity does. This is the internal transformation that happens before the external results show up.
          </p>
        </div>

        {/* The 4 Pillars - Full Width Activation Cards */}
        <div className="space-y-6 md:space-y-8 lg:space-y-12 mb-16 md:mb-24">
          {pillars.map((pillar, index) => {
            const isActive = activePillar !== null && activePillar >= index;
            
            return (
              <div
                key={index}
                className="relative"
                style={{
                  opacity: isActive ? 1 : 0.3,
                  transform: isActive ? 'translateX(0)' : index % 2 === 0 ? 'translateX(-30px)' : 'translateX(30px)',
                  transition: 'all 1000ms cubic-bezier(0.16, 1, 0.3, 1)',
                  transitionDelay: `${index * 100}ms`
                }}
              >
                {/* Mobile-First Card Design */}
                <div className="relative">
                  {/* Card Container */}
                  <div className="relative p-6 md:p-8 lg:p-10 rounded-2xl md:rounded-3xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/20 overflow-hidden">

                    {/* Content Layout - Mobile Optimized */}
                    <div className="relative flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 lg:gap-8">
                      
                      {/* Image */}
                      <div className="flex-shrink-0 mx-auto md:mx-0">
                        <div className="relative w-20 h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 rounded-xl overflow-hidden">
                          <img 
                            src={pillar.imagePath}
                            alt={pillar.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              // Fallback if image doesn't exist yet
                              e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="100" height="100"%3E%3Crect fill="%23222" width="100" height="100"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23888" font-size="12"%3EAI Image%3C/text%3E%3C/svg%3E';
                            }}
                          />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1 text-center md:text-left space-y-2 md:space-y-3">
                        {/* Title & Subtitle */}
                        <div>
                          <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                            <h4 className={`text-lg md:text-xl lg:text-2xl font-bold tracking-[0.2em] bg-gradient-to-r ${pillar.color} bg-clip-text text-transparent`}>
                              {pillar.title}
                            </h4>
                            <span className="text-xs md:text-sm text-gray-500 font-light">
                              {pillar.subtitle}
                            </span>
                          </div>
                        </div>

                        {/* Description */}
                        <p className="text-base md:text-lg lg:text-xl text-white font-semibold">
                          {pillar.description}
                        </p>

                        {/* Detail Text */}
                        <p className="text-sm md:text-base text-gray-400 leading-relaxed max-w-2xl">
                          {pillar.detail}
                        </p>
                      </div>

                      {/* Number Badge (Desktop Only) */}
                      <div className="hidden lg:flex flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/20 items-center justify-center">
                        <span className="text-lg font-bold text-yellow-400/60">
                          {index + 1}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Hip's Story - Founder Section */}
        <div 
          className="mb-16 md:mb-20 transition-all duration-1000"
          style={{ 
            opacity: scrollProgress > 0.55 ? 1 : 0,
            transform: scrollProgress > 0.55 ? 'translateY(0)' : 'translateY(40px)'
          }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="relative p-8 md:p-12 lg:p-16 rounded-3xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/20 overflow-hidden">
              
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500/10 to-transparent rounded-bl-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-yellow-500/10 to-transparent rounded-tr-full" />

              <div className="relative grid md:grid-cols-5 gap-8 md:gap-12 items-center">
                
                {/* Left: Image/Badge */}
                <div className="md:col-span-2 flex flex-col items-center md:items-start space-y-4">
                  {/* Placeholder for Hip's photo */}
                  <div className="relative w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-2xl overflow-hidden bg-gradient-to-br from-yellow-500/20 to-amber-600/20 border-2 border-yellow-500/30">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center space-y-2">
                        <div className="text-6xl">👤</div>
                        <p className="text-xs text-gray-500">Hip Rivera Photo</p>
                      </div>
                    </div>
                  </div>

                  {/* Veteran Badge */}
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-600/20 border border-yellow-500/30">
                    <span className="text-xl">🎖️</span>
                    <span className="text-sm font-bold text-yellow-400">U.S. Veteran</span>
                  </div>

                  {/* R1P Badge */}
                  <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-white/10 to-white/5 border border-white/20">
                    <span className="text-xl">💪</span>
                    <span className="text-sm font-bold text-white">R1PFitness Founder</span>
                  </div>
                </div>

                {/* Right: Content */}
                <div className="md:col-span-3 space-y-6 text-center md:text-left">
                  <div className="space-y-3">
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500">
                      Built by Hip Rivera
                    </h3>
                    <p className="text-lg md:text-xl text-gray-300 font-semibold">
                      Veteran. Entrepreneur. R1PFitness Founder.
                    </p>
                  </div>

                  <div className="space-y-4 text-base md:text-lg text-gray-400 leading-relaxed">
                    <p>
                      From the <span className="text-yellow-400 font-semibold">Dominican Republic</span> to <span className="text-yellow-400 font-semibold">10 years in the U.S. military</span>, Hip developed this system to move from survival mode to divine order.
                    </p>
                    <p>
                      After building R1PFitness and transforming hundreds of lives, he's distilled everything into this <span className="text-white font-semibold">6-week alignment system</span>.
                    </p>
                  </div>

                  {/* Founding Members Callout */}
                  <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-gradient-to-r from-yellow-500/20 to-amber-600/20 border border-yellow-500/30">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 border-2 border-black" />
                      ))}
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-gray-400">Now teaching live to</p>
                      <p className="text-lg font-bold text-yellow-400">30 Founding Members</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Final Powerful Message */}
        <div 
          className="text-center space-y-6 transition-all duration-1000 px-4"
          style={{ 
            opacity: scrollProgress > 0.65 ? 1 : 0,
            transform: scrollProgress > 0.65 ? 'translateY(0)' : 'translateY(20px)'
          }}
        >
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold text-white">
            This is what happens in 6 weeks.
          </p>
          <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
            Your spirit aligns. Your mind sharpens. Your body strengthens. Your mission activates.
          </p>
        </div>
      </div>
    </section>
  );
}
