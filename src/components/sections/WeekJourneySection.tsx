import { useState, useEffect, useRef } from 'react';

export default function WeekJourneySection() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const weeks = [
    {
      week: 1,
      title: 'Spirit Leads',
      subtitle: 'The Foundation',
      description: 'Connect with God\'s order and gratitude',
      detail: 'Your spirit is the compass that guides everything else. This week, you\'ll learn to quiet the noise and hear divine direction. Through daily practices of gratitude and prayer, you\'ll establish the spiritual foundation that makes everything else possible.',
      icon: '✨',
      color: 'from-yellow-400 to-amber-500',
      bgGradient: 'from-yellow-500/30 via-amber-500/15 to-transparent',
      bgColor: 'from-gray-900 via-yellow-900/20 to-black',
      accentColor: 'yellow-400',
      vibe: 'peaceful' // Soft, glowing, divine
    },
    {
      week: 2,
      title: 'Mental Command',
      subtitle: 'The Reprogramming',
      description: 'Reprogram your mind and inner dialogue',
      detail: 'Your thoughts create your reality. This week focuses on identifying and replacing limiting beliefs with empowering truths. You\'ll learn to control your inner dialogue and build mental resilience that carries you through any challenge.',
      icon: '🧠',
      color: 'from-blue-400 to-cyan-500',
      bgGradient: 'from-blue-500/30 via-cyan-500/15 to-transparent',
      bgColor: 'from-gray-900 via-blue-900/20 to-black',
      accentColor: 'blue-400',
      vibe: 'focused' // Sharp, electric, mental
    },
    {
      week: 3,
      title: 'Training the Temple',
      subtitle: 'The Discipline',
      description: 'Make discipline your worship',
      detail: 'Your body is a temple. This week, you\'ll establish physical practices that honor God and build strength. Training becomes an act of worship, discipline becomes devotion, and your physical transformation mirrors your spiritual growth.',
      icon: '💪',
      color: 'from-red-400 to-orange-500',
      bgGradient: 'from-red-500/30 via-orange-500/15 to-transparent',
      bgColor: 'from-gray-900 via-red-900/20 to-black',
      accentColor: 'red-400',
      vibe: 'intense' // Powerful, fiery, strong
    },
    {
      week: 4,
      title: 'Stewardship & Mission',
      subtitle: 'The Management',
      description: 'Manage what you have so God can trust you with more',
      detail: 'Faithful stewardship unlocks greater blessings. This week covers managing your time, money, relationships, and resources with excellence. You\'ll create systems that multiply your impact and prepare you for the next level.',
      icon: '🎯',
      color: 'from-green-400 to-emerald-500',
      bgGradient: 'from-green-500/30 via-emerald-500/15 to-transparent',
      bgColor: 'from-gray-900 via-green-900/20 to-black',
      accentColor: 'green-400',
      vibe: 'strategic' // Calculated, growth, abundance
    },
    {
      week: 5,
      title: 'The Reset Protocol',
      subtitle: 'The Recovery',
      description: 'Learn to recover faster than you fall',
      detail: 'Everyone falls. Winners recover faster. This week, you\'ll learn the exact protocol to bounce back from setbacks, failures, and off-days. You\'ll build resilience that makes you unstoppable and develop the mindset of a true warrior.',
      icon: '🔄',
      color: 'from-purple-400 to-pink-500',
      bgGradient: 'from-purple-500/30 via-pink-500/15 to-transparent',
      bgColor: 'from-gray-900 via-purple-900/20 to-black',
      accentColor: 'purple-400',
      vibe: 'resilient' // Transformative, healing, rebirth
    },
    {
      week: 6,
      title: 'Multiply the Alignment',
      subtitle: 'The Legacy',
      description: 'Build your 90-day plan and next mission',
      detail: 'Alignment isn\'t the end—it\'s the beginning. This final week, you\'ll create your 90-day action plan and identify your next mission. You\'ll learn how to help others rise as you rise, multiplying your impact and building a lasting legacy.',
      icon: '🚀',
      color: 'from-amber-400 to-yellow-500',
      bgGradient: 'from-amber-500/30 via-yellow-500/15 to-transparent',
      bgColor: 'from-gray-900 via-amber-900/20 to-black',
      accentColor: 'amber-400',
      vibe: 'expansive' // Explosive, limitless, legacy
    }
  ];

  // Desktop: Wheel event to change weeks
  useEffect(() => {
    if (isMobile) return;

    const handleWheel = (e: WheelEvent) => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      // Check if section is in viewport (visible on screen)
      const isInView = rect.top < window.innerHeight && rect.bottom > 0;

      if (!isInView) return;

      // Only hijack scroll if we're actively in the section
      const isActive = rect.top <= 100 && rect.bottom >= window.innerHeight - 100;
      
      if (!isActive) return;

      if (isTransitioning) {
        e.preventDefault();
        return;
      }

      // Scroll down - go to next week
      if (e.deltaY > 0) {
        if (activeWeek < weeks.length - 1) {
          e.preventDefault();
          setIsTransitioning(true);
          setActiveWeek(prev => prev + 1);
          setTimeout(() => setIsTransitioning(false), 800);
        }
        // At last week, allow scroll to next section (don't prevent)
      }
      // Scroll up - go to previous week
      else if (e.deltaY < 0) {
        if (activeWeek > 0) {
          e.preventDefault();
          setIsTransitioning(true);
          setActiveWeek(prev => prev - 1);
          setTimeout(() => setIsTransitioning(false), 800);
        }
        // At first week, allow scroll to previous section (don't prevent)
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (section) {
        section.removeEventListener('wheel', handleWheel);
      }
    };
  }, [isMobile, activeWeek, isTransitioning, weeks.length]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-black"
      style={{
        minHeight: isMobile ? 'auto' : '100vh' // Full screen height on desktop
      }}
    >
      {/* Desktop: Fixed Container */}
      <div className="hidden md:block h-screen overflow-hidden">
        {/* Background with unique color per week */}
        <div className={`absolute inset-0 bg-gradient-to-b ${weeks[activeWeek].bgColor} transition-all duration-1000`}>
          {/* Animated gradient overlay based on active week */}
          <div
            className={`absolute inset-0 bg-gradient-to-br ${weeks[activeWeek].bgGradient} transition-all duration-1000`}
          />
        </div>

        {/* Floating Navigation Buttons - Side */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-30">
          {/* Previous Week */}
          <button
            onClick={() => activeWeek > 0 && setActiveWeek(prev => prev - 1)}
            disabled={activeWeek === 0}
            className={`group relative w-14 h-14 rounded-full transition-all duration-300 ${
              activeWeek === 0
                ? 'bg-gray-800/30 cursor-not-allowed opacity-20'
                : 'bg-gradient-to-br from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 cursor-pointer hover:scale-110 shadow-lg hover:shadow-2xl'
            }`}
            title="Previous Week"
          >
            <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
            <svg
              className={`w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ${
                activeWeek === 0 ? 'text-gray-600' : `text-${weeks[activeWeek].accentColor}`
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
            </svg>
          </button>

          {/* Week Counter Display */}
          <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/20 flex items-center justify-center shadow-lg">
            <div className="text-center">
              <div className={`text-2xl font-black text-${weeks[activeWeek].accentColor} transition-colors duration-300`}>
                {activeWeek + 1}
              </div>
              <div className="text-[8px] text-gray-400 font-bold">WEEK</div>
            </div>
          </div>

          {/* Next Week */}
          <button
            onClick={() => activeWeek < weeks.length - 1 && setActiveWeek(prev => prev + 1)}
            disabled={activeWeek === weeks.length - 1}
            className={`group relative w-14 h-14 rounded-full transition-all duration-300 ${
              activeWeek === weeks.length - 1
                ? 'bg-gray-800/30 cursor-not-allowed opacity-20'
                : 'bg-gradient-to-br from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 backdrop-blur-xl border border-white/20 hover:border-white/40 cursor-pointer hover:scale-110 shadow-lg hover:shadow-2xl'
            }`}
            title="Next Week"
          >
            <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/5 transition-all duration-300" />
            <svg
              className={`w-6 h-6 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 ${
                activeWeek === weeks.length - 1 ? 'text-gray-600' : `text-${weeks[activeWeek].accentColor}`
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>

        {/* Floating particles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, i) => (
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

        {/* Content Container */}
        <div className="relative h-full flex items-center justify-center px-8 lg:px-16">
          <div className="max-w-6xl w-full">
            {/* Progress Indicator - Left Side Centered */}
            <div className="absolute left-8 lg:left-16 top-1/2 -translate-y-1/2 space-y-3">
              {weeks.map((_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 transition-all duration-500"
                  style={{
                    opacity: activeWeek === index ? 1 : 0.3
                  }}
                >
                  <div
                    className={`w-2 h-2 rounded-full transition-all duration-500 ${
                      activeWeek === index ? 'bg-yellow-400 w-8' : 'bg-gray-600'
                    }`}
                  />
                  <span
                    className={`text-xs font-bold transition-all duration-500 ${
                      activeWeek === index ? 'text-yellow-400 opacity-100' : 'text-gray-600 opacity-0'
                    }`}
                  >
                    Week {index + 1}
                  </span>
                </div>
              ))}
            </div>

            {/* Week Content - Transitions */}
            {weeks.map((week, index) => (
              <div
                key={index}
                className="absolute inset-0 flex items-center justify-center px-8 lg:px-16 transition-all duration-1000"
                style={{
                  opacity: activeWeek === index ? 1 : 0,
                  transform: activeWeek === index ? 'translateY(0) scale(1)' : 'translateY(50px) scale(0.9)',
                  pointerEvents: activeWeek === index ? 'auto' : 'none'
                }}
              >
                <div className="max-w-4xl w-full">
                  {/* Week Badge */}
                  <div className="flex items-center justify-center mb-8">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 border-4 border-black flex items-center justify-center shadow-2xl">
                        <span className="text-4xl font-black text-black">{week.week}</span>
                      </div>
                      <div className="absolute -inset-2 rounded-full bg-yellow-400/20 blur-xl animate-pulse" />
                    </div>
                  </div>

                  {/* Icon */}
                  <div className="text-8xl text-center mb-8 animate-bounce-slow">
                    {week.icon}
                  </div>

                  {/* Title */}
                  <h2 className={`text-5xl lg:text-7xl font-black text-center mb-4 bg-gradient-to-r ${week.color} bg-clip-text text-transparent`}>
                    {week.title}
                  </h2>

                  {/* Subtitle */}
                  <p className="text-2xl lg:text-3xl text-gray-400 text-center mb-6 font-light">
                    {week.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-xl lg:text-2xl text-white text-center mb-8 font-semibold">
                    {week.description}
                  </p>

                  {/* Detail */}
                  <p className="text-base lg:text-lg text-gray-400 text-center leading-relaxed max-w-3xl mx-auto">
                    {week.detail}
                  </p>

                  {/* Scroll Hint */}
                  {index < weeks.length - 1 && (
                    <div className="flex justify-center mt-12 animate-bounce">
                      <div className="text-yellow-400/60 text-sm">
                        ↓ Scroll to continue
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: Horizontal Scroll Carousel */}
      <div className="md:hidden py-16 px-4 bg-gradient-to-b from-black via-gray-900 to-black">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-500 mb-4">
            The 6-Week Journey
          </h2>
          <p className="text-base text-gray-400">
            Swipe to explore each week →
          </p>
        </div>

        {/* Horizontal Scroll Container */}
        <div className="overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide">
          <div className="flex gap-4" style={{ width: 'max-content' }}>
            {weeks.map((week, index) => (
              <div
                key={index}
                className="snap-center flex-shrink-0 w-[85vw] max-w-sm"
              >
                <div className="relative h-full p-8 rounded-3xl bg-gradient-to-br from-white/10 to-white/[0.02] backdrop-blur-xl border border-white/20 overflow-hidden">
                  {/* Gradient overlay */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${week.bgGradient} opacity-50`} />

                  {/* Content */}
                  <div className="relative space-y-6">
                    {/* Week Badge */}
                    <div className="flex justify-center">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500 to-amber-600 border-4 border-black flex items-center justify-center shadow-lg">
                        <span className="text-2xl font-black text-black">{week.week}</span>
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="text-6xl text-center">
                      {week.icon}
                    </div>

                    {/* Title */}
                    <h3 className={`text-3xl font-bold text-center bg-gradient-to-r ${week.color} bg-clip-text text-transparent`}>
                      {week.title}
                    </h3>

                    {/* Subtitle */}
                    <p className="text-lg text-gray-400 text-center font-light">
                      {week.subtitle}
                    </p>

                    {/* Description */}
                    <p className="text-base text-white text-center font-semibold">
                      {week.description}
                    </p>

                    {/* Detail */}
                    <p className="text-sm text-gray-400 text-center leading-relaxed">
                      {week.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {weeks.map((_, index) => (
            <div
              key={index}
              className="w-2 h-2 rounded-full bg-gray-600"
            />
          ))}
        </div>
      </div>

      {/* Add custom CSS for scrollbar hide */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
