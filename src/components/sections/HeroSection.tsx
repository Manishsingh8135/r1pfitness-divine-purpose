import { ArrowRight, Play, CheckCircle2, Users, Shield, Flame } from 'lucide-react';

interface HeroSectionProps {
  isVisible: boolean;
  scrollToLeadCapture: () => void;
}

export default function HeroSection({ isVisible, scrollToLeadCapture }: HeroSectionProps) {
  return (
    <section className="relative pt-32 md:pt-40 pb-20 px-6 lg:px-8 min-h-screen flex items-center">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src="/images/divine-hero-4.jpeg"
          alt="Divine Purpose Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-20 w-full">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Content */}
          <div className={`text-center lg:text-left transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/20 mb-6 md:mb-8">
              <Flame className="w-4 h-4 text-yellow-500" />
              <span className="text-xs md:text-sm font-semibold tracking-wide text-yellow-500 uppercase">Founding Member: $197 | 30 Spots Only</span>
            </div>

            <h1 className="font-display mb-6 md:mb-8 leading-[1.1] tracking-tight">
              <span className="block text-5xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] [text-shadow:0_0_40px_rgba(250,204,21,0.25)] mb-2">
                The Alignment
              </span>
              <span className="block text-6xl md:text-8xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 drop-shadow-[0_0_50px_rgba(250,204,21,0.9)] [filter:drop-shadow(0_0_30px_rgba(251,191,36,0.7))]">
                Blueprint
              </span>
              <span className="block text-3xl md:text-5xl lg:text-6xl font-bold text-gray-300 mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
                Mentorship
              </span>
            </h1>

            <div className="mb-8 md:mb-10 space-y-4">
              <p className="text-xl md:text-2xl lg:text-3xl font-bold text-yellow-400 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] italic font-display">
                "You're not lazy.<br />You're misaligned."
              </p>
              <p className="text-base md:text-lg lg:text-xl text-gray-300 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] max-w-xl">
                6 weeks to rebuild your life through Spirit, Mind, Body, and Mission.
              </p>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] max-w-lg">
                Join a live, faith-based mentorship that realigns how you think, move, and lead.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 lg:justify-start justify-center items-center lg:items-start">
              <button
                onClick={scrollToLeadCapture}
                className="w-full sm:w-auto group relative px-6 md:px-8 py-3 md:py-4 bg-gradient-to-br from-yellow-400 via-yellow-500 to-amber-600 rounded-full font-bold text-base md:text-lg shadow-[0_0_40px_rgba(218,165,32,0.5),inset_0_1px_2px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(218,165,32,0.8)] transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 border border-yellow-300/30"
              >
                <span className="relative z-10 drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]">Join The 6-Week Mentorship</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform drop-shadow-[0_1px_3px_rgba(0,0,0,0.5)]" />
                <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-transparent to-white/25" />
              </button>
              <button className="w-full sm:w-auto group relative px-6 md:px-8 py-3 md:py-4 backdrop-blur-xl bg-gradient-to-b from-yellow-500/10 via-black/30 to-yellow-600/15 border border-white/20 rounded-full font-bold text-base md:text-lg hover:border-yellow-400/40 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(218,165,32,0.2),inset_0_1px_1px_rgba(255,255,255,0.1)]">
                <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-yellow-500/20 to-transparent blur-sm rounded-b-full" />
                <Play className="relative z-10 w-5 h-5 text-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.6)]" />
                <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">Watch Overview</span>
              </button>
            </div>

            <div className="mt-12 md:mt-16 flex flex-wrap lg:justify-start justify-center gap-6 md:gap-8 text-xs md:text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-yellow-500" />
                <span>6 Live 90-Min Sessions</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-yellow-500" />
                <span>30 Founding Members Only</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-yellow-500" />
                <span>Built by a Veteran</span>
              </div>
            </div>
          </div>

          {/* Right: Visual Space - Empty for background image to show through */}
          <div className="hidden lg:block relative h-[600px]">
            {/* Empty space - lets the background image shine through */}
          </div>
        </div>
      </div>
    </section>
  );
}
