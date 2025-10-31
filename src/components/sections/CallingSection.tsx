import { LucideIcon } from 'lucide-react';

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
}

interface CallingSectionProps {
  pillars: Pillar[];
  visibleSections: Set<string>;
  sectionRefs: React.MutableRefObject<{ [key: string]: HTMLDivElement | null }>;
}

export default function CallingSection({ pillars, visibleSections, sectionRefs }: CallingSectionProps) {
  return (
    <section className="relative py-32 md:py-40 px-6 lg:px-8 overflow-hidden" id="pillars" ref={(el) => { if (el) sectionRefs.current['pillars'] = el; }}>
      {/* Seamless continuation of dark background */}
      <div className="absolute inset-0 bg-black" />
      
      {/* Ambient divine particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-yellow-500/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${10 + Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Radial glow from center */}
      <div className="absolute inset-0 bg-gradient-radial from-yellow-500/5 via-transparent to-transparent opacity-50" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Title Section */}
        <div className={`text-center mb-20 md:mb-32 transition-all duration-1000 ${
          visibleSections.has('pillars') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}>
          <h2 className="font-display text-5xl md:text-7xl lg:text-8xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 drop-shadow-[0_0_60px_rgba(250,204,21,0.6)]">
            The Calling
          </h2>
          <p className="text-xl md:text-2xl lg:text-3xl text-gray-400 font-light tracking-wide">
            From survival mode to divine alignment.
          </p>
        </div>

        {/* Divine Pillars */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {pillars.map((pillar, index) => (
            <div
              key={index}
              className={`group relative transition-all duration-1000 ${
                visibleSections.has('pillars') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{
                animationDelay: `${index * 200}ms`,
                transitionDelay: `${index * 200}ms`
              }}
            >
              {/* Pillar Structure - Tall Glass Column */}
              <div className="relative h-[500px] md:h-[600px]">
                {/* Divine light beam from top */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-yellow-400/60 via-yellow-500/30 to-transparent" />
                
                {/* Main glass pillar */}
                <div className="absolute inset-0 backdrop-blur-2xl bg-gradient-to-b from-yellow-500/5 via-black/20 to-yellow-600/10 border-l border-r border-yellow-500/20 group-hover:border-yellow-400/40 transition-all duration-700">
                  {/* Inner glow streaks */}
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                  
                  {/* Vertical light streaks */}
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-yellow-400/40 to-transparent animate-pulse" />
                  <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-yellow-400/40 to-transparent animate-pulse" style={{ animationDelay: '1s' }} />
                  
                  {/* Bottom glow reflection */}
                  <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-yellow-500/20 via-amber-400/10 to-transparent blur-xl" />
                </div>

                {/* Content inside pillar */}
                <div className="relative h-full flex flex-col items-center justify-center px-6 md:px-8 text-center">
                  {/* Icon with divine glow */}
                  <div className="mb-8 relative">
                    <div className="absolute inset-0 bg-yellow-500/20 blur-2xl rounded-full scale-150 group-hover:scale-200 transition-transform duration-700" />
                    <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-full bg-gradient-to-br from-yellow-500/20 to-amber-600/20 border-2 border-yellow-500/30 flex items-center justify-center group-hover:border-yellow-400/50 transition-all duration-700 group-hover:shadow-[0_0_40px_rgba(250,204,21,0.6)]">
                      <pillar.icon className="w-10 h-10 md:w-12 md:h-12 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.8)] group-hover:scale-110 transition-transform duration-700" />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-4 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)] group-hover:text-yellow-400 transition-colors duration-700">
                    {pillar.title}
                  </h3>

                  {/* Description */}
                  <p className="text-base md:text-lg text-gray-400 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] group-hover:text-gray-300 transition-colors duration-700">
                    {pillar.description}
                  </p>

                  {/* Bottom accent line */}
                  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-16 h-px bg-gradient-to-r from-transparent via-yellow-500/50 to-transparent group-hover:w-24 group-hover:via-yellow-400/70 transition-all duration-700" />
                </div>

                {/* Ambient particles around pillar */}
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-yellow-500/60 rounded-full animate-float opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{
                      left: `${20 + Math.random() * 60}%`,
                      top: `${Math.random() * 100}%`,
                      animationDelay: `${i * 0.5}s`,
                      animationDuration: `${3 + Math.random() * 2}s`
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
