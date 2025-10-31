import { useState, useEffect, useRef } from 'react';

export default function ShiftSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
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
      } else {
        setIsInView(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative py-40 md:py-56 lg:py-64 px-6 lg:px-8 overflow-hidden" 
      id="shift"
    >
      {/* Background: Hero Image */}
      <div className="absolute inset-0">
        <img 
          src="/images/shiftsection/shift-section-hero.jpg" 
          alt="" 
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Main Content */}
        <div className="text-center space-y-16 md:space-y-20">
          {/* Title */}
          <div className="space-y-6">
            <h2 
              className="font-display text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 transition-all duration-[1500ms]"
              style={{ 
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                textShadow: '0 0 60px rgba(250, 204, 21, 0.3)'
              }}
            >
              The Shift
            </h2>

            {/* Hook Line */}
            <h3 
              className="text-3xl md:text-4xl lg:text-5xl font-bold text-white transition-all duration-[1500ms]"
              style={{ 
                opacity: isInView ? 1 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '200ms'
              }}
            >
              You're not lazy. You're misaligned.
            </h3>

            {/* Subtitle */}
            <p 
              className="text-lg md:text-xl lg:text-2xl text-gray-400 font-light max-w-3xl mx-auto leading-relaxed transition-all duration-[1500ms]"
              style={{ 
                opacity: isInView ? 0.9 : 0,
                transform: isInView ? 'translateY(0)' : 'translateY(20px)',
                transitionDelay: '400ms'
              }}
            >
              Before your habits change, your identity does. This is the internal transformation that happens before the external results show up.
            </p>
          </div>

          {/* The 4 Pillars */}
          <div 
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-5xl mx-auto transition-all duration-[1500ms]"
            style={{ 
              opacity: scrollProgress > 0.2 ? 1 : 0,
              transform: scrollProgress > 0.2 ? 'translateY(0)' : 'translateY(30px)'
            }}
          >
            {[
              { title: 'SPIRIT', desc: 'God leads, you follow', delay: '0ms' },
              { title: 'MIND', desc: 'Your thoughts obey your mission', delay: '100ms' },
              { title: 'BODY', desc: 'Discipline becomes worship', delay: '200ms' },
              { title: 'MISSION', desc: 'You rise so others can rise', delay: '300ms' }
            ].map((pillar, i) => (
              <div
                key={i}
                className="group relative p-6 md:p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 hover:border-yellow-500/30 transition-all duration-500 hover:scale-105"
                style={{
                  transitionDelay: pillar.delay
                }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-yellow-500/0 to-yellow-500/0 group-hover:from-yellow-500/5 group-hover:to-yellow-500/10 transition-all duration-500" />
                
                <div className="relative space-y-3">
                  <h4 className="text-sm md:text-base font-bold tracking-[0.2em] text-yellow-400">
                    {pillar.title}
                  </h4>
                  <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 6-Week Journey */}
          <div 
            className="max-w-4xl mx-auto transition-all duration-[1500ms]"
            style={{ 
              opacity: scrollProgress > 0.4 ? 1 : 0,
              transform: scrollProgress > 0.4 ? 'translateY(0)' : 'translateY(30px)'
            }}
          >
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-8 md:mb-12">
              The 6-Week Journey
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4 md:gap-6">
              {[
                { week: 1, title: 'Spirit Leads', desc: 'Connect with God\'s order and gratitude' },
                { week: 2, title: 'Mental Command', desc: 'Reprogram your mind and inner dialogue' },
                { week: 3, title: 'Training the Temple', desc: 'Make discipline your worship' },
                { week: 4, title: 'Stewardship & Mission', desc: 'Manage what you have' },
                { week: 5, title: 'The Reset Protocol', desc: 'Recover faster than you fall' },
                { week: 6, title: 'Multiply the Alignment', desc: 'Build your 90-day plan' }
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative p-5 md:p-6 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-yellow-500/30 transition-all duration-500"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 border border-yellow-500/30 flex items-center justify-center">
                      <span className="text-sm md:text-base font-bold text-yellow-400">{item.week}</span>
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="text-base md:text-lg font-bold text-white">{item.title}</h4>
                      <p className="text-sm md:text-base text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hip's Story */}
          <div 
            className="max-w-3xl mx-auto p-8 md:p-10 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm border border-white/10 transition-all duration-[1500ms]"
            style={{ 
              opacity: scrollProgress > 0.6 ? 1 : 0,
              transform: scrollProgress > 0.6 ? 'translateY(0)' : 'translateY(30px)'
            }}
          >
            <div className="space-y-4">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
                Built by Hip Rivera
              </h3>
              <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                Veteran. Entrepreneur. R1PFitness Founder.
              </p>
              <p className="text-base md:text-lg text-gray-400 leading-relaxed">
                From the Dominican Republic to 10 years in the U.S. military, Hip developed this system to move from survival mode to divine order.
              </p>
              <p className="text-base md:text-lg text-yellow-400/80 font-semibold">
                Now he's teaching it live to 30 founding members.
              </p>
            </div>
          </div>

          {/* Final Message */}
          <div 
            className="transition-all duration-[1500ms]"
            style={{ 
              opacity: scrollProgress > 0.7 ? 1 : 0,
              transform: scrollProgress > 0.7 ? 'translateY(0)' : 'translateY(20px)'
            }}
          >
            <p className="text-lg md:text-xl text-gray-500 font-light italic">
              This is what happens in 6 weeks.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
