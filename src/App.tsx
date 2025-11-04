import { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Shield,
  Compass,
  Crown,
  ArrowRight,
  CheckCircle2,
  Star,
  Target
} from 'lucide-react';
import { LeadCaptureSection } from './components/LeadCaptureSection';
import { AnimatedBackground } from './components/AnimatedBackground';
import HeroSection from './components/sections/HeroSection';
import CallingSection from './components/sections/CallingSection';
import ShiftSectionV2 from './components/sections/ShiftSectionV2';
import WeekJourneySection from './components/sections/WeekJourneySection';
import BenefitsSection from './components/sections/BenefitsSection';
import FAQSection from './components/sections/FAQSection';

function App() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setVisibleSections((prev) => new Set(prev).add(entry.target.id));
        }
      });
    }, observerOptions);

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      observer.disconnect();
    };
  }, []);

  const scrollToLeadCapture = () => {
    const element = document.getElementById('apply');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillars = [
    {
      icon: Crown,
      title: "Divine Alignment",
      description: "Walk in your God-given purpose with unwavering faith and clarity"
    },
    {
      icon: Shield,
      title: "Disciplined Action",
      description: "Build systems that honor your calling and compound your impact"
    },
    {
      icon: Compass,
      title: "Strategic Vision",
      description: "Lead with wisdom, move with precision, execute with excellence"
    }
  ];

  const benefits = [
    "6 live 90-minute Zoom mentorship sessions",
    "Lifetime replay access to all sessions",
    "Alignment Workbook with weekly exercises",
    "Private Telegram/Discord community group",
    "Weekly Q&A with Hip Rivera",
    "Operation Double Rise referral opportunity"
  ];

  const testimonials = [
    {
      name: "Marcus Reed",
      role: "Founder & CEO",
      quote: "This mentorship didn't just change my business — it transformed how I lead, love, and live.",
      rating: 5
    },
    {
      name: "David Chen",
      role: "Ministry Leader",
      quote: "I finally found alignment between my faith and my work. The clarity is unmatched.",
      rating: 5
    },
    {
      name: "Jonathan Mills",
      role: "Entrepreneur",
      quote: "The most powerful investment I've made in myself. Worth every single penny.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <AnimatedBackground />

      <div
        className="pointer-events-none fixed inset-0 z-50 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(218, 165, 32, 0.08), transparent 40%)`
        }}
      />

      <div className="relative z-10">
        <nav className={`fixed left-0 right-0 z-50 transition-all duration-700 ease-out ${
          scrolled ? 'top-4' : 'top-0'
        }`}>
          <div className={`max-w-7xl mx-auto transition-all duration-700 ${
            scrolled ? 'px-6 lg:px-8' : 'px-6 lg:px-8'
          }`}>
            <div className={`group relative transition-all duration-700 ${
              scrolled ? 'rounded-full' : 'rounded-none'
            }`}>
              {/* Divine light rim on top edge - only visible when scrolled */}
              <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent transition-all duration-700 ${
                scrolled ? 'opacity-100 rounded-t-full' : 'opacity-0'
              }`} />
              
              {/* Glass layers with light refraction - fade in on scroll */}
              <div className={`absolute inset-0 bg-gradient-to-b from-yellow-500/10 via-amber-500/5 to-yellow-600/15 transition-all duration-700 ${
                scrolled ? 'opacity-100 rounded-full' : 'opacity-0 rounded-none'
              }`} />
              <div className={`absolute inset-0 backdrop-blur-2xl transition-all duration-700 ${
                scrolled ? 'bg-black/30 opacity-100 rounded-full' : 'bg-black/0 opacity-0 rounded-none'
              }`} />
              
              {/* Bottom glow reflection - only visible when scrolled */}
              <div className={`absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-yellow-500/20 via-amber-400/10 to-transparent blur-sm transition-all duration-700 ${
                scrolled ? 'opacity-100 rounded-b-full' : 'opacity-0'
              }`} />
              
              {/* Edge highlights - fade in on scroll */}
              <div className={`absolute inset-0 transition-all duration-700 ${
                scrolled 
                  ? 'border border-white/10 rounded-full shadow-[0_0_60px_rgba(218,165,32,0.3),inset_0_1px_1px_rgba(255,255,255,0.1)] opacity-100' 
                  : 'border-0 rounded-none opacity-0'
              }`} />
              
              <div className={`relative px-6 lg:px-8 flex items-center justify-between transition-all duration-700 ${
                scrolled ? 'py-4 md:py-5' : 'py-6 md:py-8'
              }`}>
                <div className="flex items-center gap-2">
                  <Sparkles className={`w-5 h-5 md:w-6 md:h-6 text-yellow-400 transition-all duration-700 ${
                    scrolled ? 'drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]' : 'drop-shadow-[0_0_12px_rgba(250,204,21,1)]'
                  }`} />
                  <span className={`text-base md:text-xl font-bold tracking-tight text-white transition-all duration-700 ${
                    scrolled 
                      ? 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] [text-shadow:0_0_20px_rgba(250,204,21,0.3)]'
                      : 'drop-shadow-[0_4px_16px_rgba(0,0,0,1)] [text-shadow:0_0_30px_rgba(250,204,21,0.5)]'
                  }`}>
                    THE ALIGNMENT BLUEPRINT
                  </span>
                </div>
                <button
                  onClick={scrollToLeadCapture}
                  className={`relative rounded-full font-semibold text-sm md:text-base transition-all duration-700 ${
                    scrolled
                      ? 'px-4 md:px-6 py-2 md:py-2.5 bg-gradient-to-br from-yellow-500 via-yellow-600 to-amber-600 shadow-[0_0_30px_rgba(218,165,32,0.4),inset_0_1px_1px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(218,165,32,0.7)] border border-yellow-400/20'
                      : 'px-5 md:px-7 py-2.5 md:py-3 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-500 shadow-[0_0_40px_rgba(218,165,32,0.6),inset_0_1px_2px_rgba(255,255,255,0.4)] hover:shadow-[0_0_50px_rgba(218,165,32,0.9)] border border-yellow-300/30'
                  } hover:scale-105`}
                >
                  <span className="relative z-10 drop-shadow-[0_1px_2px_rgba(0,0,0,0.5)]">Join Now</span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent to-white/20" />
                </button>
              </div>
            </div>
          </div>
        </nav>

        <HeroSection isVisible={isVisible} scrollToLeadCapture={scrollToLeadCapture} />

        <CallingSection pillars={pillars} visibleSections={visibleSections} sectionRefs={sectionRefs} />

        <ShiftSectionV2 />

        <WeekJourneySection />

        <section className="py-12 md:py-20 px-6 lg:px-8" id="benefits" ref={(el) => { if (el) sectionRefs.current['benefits'] = el; }}>
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500">
                What's Included
              </h2>
              <p className="text-lg md:text-xl text-gray-400 font-light">Everything you need to step into alignment</p>
            </div>

            <div className={`relative p-6 md:p-12 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border border-white/10 shadow-[0_0_50px_rgba(218,165,32,0.1)] transition-all duration-700 ${
              visibleSections.has('benefits') ? 'animate-scale-in' : 'opacity-0'
            }`}>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-500/5 to-transparent" />

              <div className="relative grid md:grid-cols-2 gap-4 md:gap-6">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className={`flex items-start gap-3 md:gap-4 p-3 md:p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/5 hover:border-yellow-500/30 hover:bg-white/10 transition-all duration-300 transform hover:scale-105 cursor-default group ${
                      visibleSections.has('benefits') ? 'animate-slide-up' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-yellow-500 flex-shrink-0 mt-0.5 group-hover:animate-glow-pulse transition-all" />
                    <span className="text-base md:text-lg">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/10 text-center">
                <div className="mb-6 animate-slide-up">
                  <div className="text-4xl md:text-5xl font-bold mb-2">
                    <span className="text-gray-500 line-through text-2xl md:text-3xl mr-3">$297</span>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 animate-shimmer">$197</span>
                  </div>
                  <p className="text-base md:text-lg text-gray-400">Founding Member Price</p>
                  <p className="text-sm text-yellow-400 mt-2">Limited to 30 members only</p>
                </div>

                <button
                  onClick={scrollToLeadCapture}
                  className="w-full md:w-auto px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full font-bold text-lg md:text-xl hover:shadow-[0_0_50px_rgba(218,165,32,0.7)] transition-all duration-300 hover:scale-105 active:scale-95 animate-float-in-up"
                >
                  Join The 6-Week Mentorship
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20 px-6 lg:px-8" id="testimonials" ref={(el) => { if (el) sectionRefs.current['testimonials'] = el; }}>
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 md:mb-16">
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500">
                Transformation Stories
              </h2>
              <p className="text-lg md:text-xl text-gray-400 font-light">Hear from leaders who answered the call</p>
            </div>

            <div className="grid md:grid-cols-3 gap-4 md:gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className={`group p-6 md:p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 hover:border-yellow-500/30 transition-all duration-500 hover:scale-105 ${
                    visibleSections.has('testimonials') ? 'animate-elastic-bounce' : 'opacity-0'
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="flex gap-1 mb-4 md:mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 md:w-5 md:h-5 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>

                  <p className="text-sm md:text-base text-gray-300 mb-4 md:mb-6 leading-relaxed italic">"{testimonial.quote}"</p>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-yellow-500/30 to-yellow-600/30 border border-yellow-500/50" />
                    <div>
                      <div className="text-sm md:text-base font-semibold">{testimonial.name}</div>
                      <div className="text-xs md:text-sm text-gray-500">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FAQSection />

        <div id="apply">
          <LeadCaptureSection />
        </div>

        <section className="py-16 md:py-32 px-6 lg:px-8" id="cta" ref={(el) => { if (el) sectionRefs.current['cta'] = el; }}>
          <div className="max-w-5xl mx-auto">
            <div className={`relative p-8 md:p-16 rounded-3xl bg-gradient-to-br from-yellow-500/10 via-yellow-600/5 to-transparent backdrop-blur-xl border border-yellow-500/20 shadow-[0_0_100px_rgba(218,165,32,0.2)] ${
              visibleSections.has('cta') ? 'animate-scale-in' : 'opacity-0'
            }`}>
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-yellow-500/5 to-transparent" />

              <div className="relative text-center">
                <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-yellow-500 mx-auto mb-4 md:mb-6 animate-float" />
                
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-black mb-4 md:mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500">
                  Your Calling Awaits
                </h2>
                
                <p className="text-lg md:text-xl text-gray-300 mb-8 md:mb-10 leading-relaxed max-w-3xl mx-auto font-light">
                  This is your moment to step into divine alignment. To lead with faith, move with discipline,
                  and build something eternal.
                </p>

                {/* Urgency + Pricing */}
                <div className="mb-8 md:mb-10 space-y-4">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30">
                    <span className="text-red-400 font-bold text-sm md:text-base">⚡ Only 30 Founding Member Spots</span>
                  </div>
                  
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-gray-500 line-through text-xl md:text-2xl">$297</span>
                    <span className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-500">$197</span>
                  </div>
                  
                  <p className="text-sm md:text-base text-gray-400">
                    <span className="text-yellow-400 font-semibold">Founding Member Price</span> — Save $100
                  </p>
                </div>

                <button
                  onClick={scrollToLeadCapture}
                  className="w-full md:w-auto px-8 md:px-12 py-4 md:py-6 bg-gradient-to-r from-yellow-600 to-yellow-500 rounded-full font-bold text-lg md:text-xl hover:shadow-[0_0_60px_rgba(218,165,32,0.8)] transition-all duration-300 hover:scale-110 active:scale-95 inline-flex items-center justify-center gap-3 group mb-8"
                >
                  Join The 6-Week Mentorship
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Guarantee */}
                <div className="max-w-2xl mx-auto p-6 md:p-8 rounded-2xl bg-white/5 border border-white/10 mb-8">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-green-400" />
                    </div>
                    <div className="text-left">
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2">100% Alignment Guarantee</h3>
                      <p className="text-sm md:text-base text-gray-400 leading-relaxed">
                        If you're not stronger, clearer, and more aligned after 6 weeks, we'll refund every penny. No questions asked.
                      </p>
                    </div>
                  </div>
                </div>

                {/* DOUBLE RISE */}
                <div className="max-w-2xl mx-auto p-6 md:p-8 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 text-3xl">🎁</div>
                    <div className="text-left">
                      <h3 className="text-lg md:text-xl font-bold text-white mb-2">Operation Double Rise</h3>
                      <p className="text-sm md:text-base text-gray-400 leading-relaxed mb-3">
                        Know someone who needs this? Use code <span className="text-yellow-400 font-bold">DOUBLE RISE</span> to gift them a seat at 50% off.
                      </p>
                      <p className="text-xs text-gray-500">
                        Available for 72 hours after your enrollment.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <footer className="py-8 md:py-12 px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-7xl mx-auto text-center text-gray-500">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-4 h-4 md:w-5 md:h-5 text-yellow-500" />
              <span className="text-sm md:text-base font-bold text-white">THE ALIGNMENT BLUEPRINT</span>
            </div>
            <p className="text-xs md:text-sm">© 2025 The Alignment Blueprint. All rights reserved.</p>
            <p className="text-xs mt-2">Built for leaders called to greatness.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
