import { useState, useEffect, useRef } from 'react';
import { Video, Clock, BookOpen, Users, MessageCircle, Gift } from 'lucide-react';

export default function BenefitsSection() {
  const [isInView, setIsInView] = useState(false);
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          // Stagger card animations
          benefits.forEach((_, index) => {
            setTimeout(() => {
              setVisibleCards(prev => [...prev, index]);
            }, index * 150);
          });
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const benefits = [
    {
      icon: Video,
      title: '6 Live 90-Minute Sessions',
      description: 'Weekly Zoom mentorship with Hip Rivera. Deep dives, Q&A, and real-time coaching.',
      color: 'from-yellow-400 to-amber-500',
      iconBg: 'from-yellow-500/20 to-amber-500/20',
      borderColor: 'border-yellow-500/30'
    },
    {
      icon: Clock,
      title: 'Lifetime Replay Access',
      description: 'Never miss a session. Watch recordings anytime, anywhere. Keep the lessons forever.',
      color: 'from-blue-400 to-cyan-500',
      iconBg: 'from-blue-500/20 to-cyan-500/20',
      borderColor: 'border-blue-500/30'
    },
    {
      icon: BookOpen,
      title: 'Alignment Workbook',
      description: 'Your personal roadmap. Weekly exercises, reflection prompts, and action plans.',
      color: 'from-green-400 to-emerald-500',
      iconBg: 'from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30'
    },
    {
      icon: Users,
      title: 'Private Community',
      description: 'Join 30 founding members in our exclusive Telegram/Discord group. Brotherhood & accountability.',
      color: 'from-purple-400 to-pink-500',
      iconBg: 'from-purple-500/20 to-pink-500/20',
      borderColor: 'border-purple-500/30'
    },
    {
      icon: MessageCircle,
      title: 'Weekly Q&A with Hip',
      description: 'Direct access to Hip between sessions. Get your questions answered, stay on track.',
      color: 'from-orange-400 to-red-500',
      iconBg: 'from-orange-500/20 to-red-500/20',
      borderColor: 'border-orange-500/30'
    },
    {
      icon: Gift,
      title: 'Operation Double Rise',
      description: 'Gift a seat to someone who needs it. Use code DOUBLE RISE for 50% off (72 hours).',
      color: 'from-amber-400 to-yellow-500',
      iconBg: 'from-amber-500/20 to-yellow-500/20',
      borderColor: 'border-amber-500/30'
    }
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-32 px-4 md:px-6 lg:px-8 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden"
      id="benefits"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${15 + Math.random() * 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div 
          className="text-center mb-16 md:mb-20 space-y-4 md:space-y-6 transition-all duration-1000"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(30px)'
          }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500">
            What's Included
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-gray-400 max-w-3xl mx-auto">
            Everything you need to step into alignment
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            const isVisible = visibleCards.includes(index);
            
            return (
              <div
                key={index}
                className="group relative transition-all duration-700"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)'
                }}
              >
                {/* Card */}
                <div className={`relative h-full p-6 md:p-8 rounded-2xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-xl border ${benefit.borderColor} overflow-hidden transition-all duration-500 hover:scale-105 hover:border-opacity-60`}>
                  
                  {/* Glow effect on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className={`absolute inset-0 bg-gradient-to-br ${benefit.iconBg} blur-xl`} />
                  </div>

                  {/* Content */}
                  <div className="relative space-y-4">
                    {/* Icon */}
                    <div className={`w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br ${benefit.iconBg} border ${benefit.borderColor} flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                      <Icon className={`w-7 h-7 md:w-8 md:h-8 bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent', WebkitBackgroundClip: 'text' }} />
                    </div>

                    {/* Title */}
                    <h3 className={`text-xl md:text-2xl font-bold bg-gradient-to-r ${benefit.color} bg-clip-text text-transparent`}>
                      {benefit.title}
                    </h3>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>

                  {/* Bottom accent line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${benefit.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div 
          className="mt-16 md:mt-20 text-center transition-all duration-1000 delay-500"
          style={{
            opacity: isInView ? 1 : 0,
            transform: isInView ? 'translateY(0)' : 'translateY(30px)'
          }}
        >
          <p className="text-base md:text-lg text-gray-400 mb-6">
            <span className="text-white font-semibold">30 founding member spots only.</span> Once they're gone, they're gone.
          </p>
          
          {/* Value Statement */}
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30">
            <span className="text-yellow-400 text-2xl">✨</span>
            <span className="text-white font-semibold">Total Value: Over $2,000</span>
            <span className="text-yellow-400 text-2xl">✨</span>
          </div>
        </div>
      </div>
    </section>
  );
}
