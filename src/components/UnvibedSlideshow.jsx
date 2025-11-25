import { useEffect, useState } from 'react';

export default function UnvibedSlideshow() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showScrollIndicator, setShowScrollIndicator] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;

      // Calculate which slide should be active based on scroll position
      const slideIndex = Math.floor(scrollPosition / windowHeight);
      setCurrentSlide(Math.min(slideIndex, 4)); // 5 slides (0-4)

      // Hide scroll indicator after the last slide (when entering main content)
      // Show it when scrolling back up into the slideshow
      const totalSlideshowHeight = windowHeight * 5; // 5 slides
      setShowScrollIndicator(scrollPosition < totalSlideshowHeight);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Atmospheric Noise Texture */}
      <div
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Scroll Indicator - stays fixed throughout slideshow, disappears after */}
      <div className={`fixed bottom-12 left-1/2 transform -translate-x-1/2 z-50 pointer-events-none transition-opacity duration-300 ${showScrollIndicator ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex flex-col items-center gap-2 animate-bounce">
          <span className="text-sm text-unvibed-text-muted font-medium tracking-wide uppercase">
            Scroll to continue
          </span>
          <svg
            className="w-6 h-6 text-unvibed-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>

      {/* Slide 1 - The AI Promise */}
      <section className="h-screen flex items-center justify-center relative snap-start bg-gradient-to-b from-[#020617] via-[#0a0f1c] to-black">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className={`flex flex-col items-center justify-center h-full pt-32 md:pt-40 transition-all duration-700 ${currentSlide >= 0 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-12 relative w-full max-w-2xl">
              {/* Visual: Clean, polished prototype mockup - ENLARGED */}
              <div className="bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 rounded-2xl p-8 md:p-10 backdrop-blur-sm shadow-2xl shadow-blue-500/10 transform hover:scale-[1.02] transition-transform duration-300">
                {/* Header/Nav */}
                <div className="flex items-center justify-between mb-8 pb-6 border-b border-blue-500/20">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/30"></div>
                    <div className="h-4 w-32 bg-blue-500/30 rounded"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20"></div>
                    <div className="w-8 h-8 rounded-full bg-purple-500/20"></div>
                  </div>
                </div>

                {/* Main Content Area - Cards */}
                <div className="space-y-6">
                  {/* Title Section */}
                  <div className="space-y-3">
                    <div className="h-8 bg-blue-500/30 rounded w-2/3"></div>
                    <div className="h-4 bg-blue-500/15 rounded w-1/2"></div>
                  </div>

                  {/* Stats/Metrics Row */}
                  <div className="grid grid-cols-3 gap-4 py-4">
                    <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                      <div className="h-3 bg-blue-500/30 rounded w-12 mb-2"></div>
                      <div className="h-6 bg-blue-500/40 rounded w-16"></div>
                    </div>
                    <div className="bg-purple-500/10 rounded-lg p-4 border border-purple-500/20">
                      <div className="h-3 bg-purple-500/30 rounded w-12 mb-2"></div>
                      <div className="h-6 bg-purple-500/40 rounded w-16"></div>
                    </div>
                    <div className="bg-blue-500/10 rounded-lg p-4 border border-blue-500/20">
                      <div className="h-3 bg-blue-500/30 rounded w-12 mb-2"></div>
                      <div className="h-6 bg-blue-500/40 rounded w-16"></div>
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="bg-blue-500/5 rounded-xl p-6 border border-blue-500/10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="h-5 bg-blue-500/25 rounded w-1/3"></div>
                      <div className="h-8 w-20 bg-blue-500/30 rounded-lg"></div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-3 bg-blue-500/15 rounded w-full"></div>
                      <div className="h-3 bg-blue-500/15 rounded w-5/6"></div>
                      <div className="h-3 bg-blue-500/15 rounded w-4/6"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-balance leading-tight">
              AI helped you start.
            </h2>
            <p className="text-base md:text-lg text-slate-300 mt-4 max-w-md">
              You built something in a weekend. It demos well. It looks impressive.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 2 - The Peel-Back Reality */}
      <section className="h-screen flex items-center justify-center relative snap-start bg-gradient-to-b from-black via-[#0f0a0a] to-[#1a0a0a]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className={`flex flex-col items-center justify-center h-full pt-32 md:pt-40 transition-all duration-700 ${currentSlide >= 1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-12 relative w-full max-w-2xl">
              {/* Visual: Peeling back to reveal chaos - ENLARGED */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-2xl p-16 md:p-20 backdrop-blur-sm transform rotate-1 shadow-2xl shadow-red-500/10">
                  <div className="space-y-4 opacity-70">
                    <div className="h-4 bg-red-500/40 rounded w-full animate-pulse"></div>
                    <div className="h-4 bg-red-500/30 rounded w-4/5 animate-pulse" style={{ animationDelay: '100ms' }}></div>
                    <div className="h-4 bg-orange-500/40 rounded w-3/5 animate-pulse" style={{ animationDelay: '200ms' }}></div>
                    <div className="h-4 bg-red-500/30 rounded w-full animate-pulse" style={{ animationDelay: '300ms' }}></div>
                    <div className="h-4 bg-orange-500/40 rounded w-2/3 animate-pulse" style={{ animationDelay: '400ms' }}></div>
                  </div>
                </div>
                <div className="relative bg-unvibed-gray/80 border border-unvibed-border rounded-2xl p-16 md:p-20 backdrop-blur-sm transform -rotate-1 shadow-2xl">
                  <div className="font-mono text-sm md:text-base text-left space-y-3 text-red-400/70">
                    <div className="transition-all duration-300 hover:text-red-400">// TODO: fix this later</div>
                    <div className="transition-all duration-300 hover:text-red-400">// Quick hack - refactor needed</div>
                    <div className="transition-all duration-300 hover:text-orange-400">const result = data?.user?.profile?.settings || { }</div>
                    <div className="text-orange-400/70 mt-4 transition-all duration-300 hover:text-orange-400">⚠️ Duplicated logic across 7 files</div>
                  </div>
                </div>
              </div>
            </div>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 text-balance leading-tight">
              But speed isn't the same as structure.
            </h2>
            <p className="text-base md:text-lg text-slate-300 mt-4 max-w-md">
              Under the surface: tangled logic, AI artifacts, and fragile assumptions.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 3 - The Prototype Trap */}
      <section className="h-screen flex items-center justify-center relative snap-start bg-gradient-to-b from-[#1a0a0a] via-[#0a0a0a] to-black">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className={`flex flex-col items-center justify-center h-full pt-32 md:pt-40 transition-all duration-700 ${currentSlide >= 2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="mb-12 relative w-full max-w-3xl">
              {/* Visual: Broken/fragile components showing different failure modes */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {/* Component 1: Missing data */}
                <div className="border border-red-500/30 rounded-xl p-6 bg-red-500/5 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/5 animate-pulse">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded bg-red-500/30"></div>
                    <div className="h-3 bg-red-500/40 rounded w-20"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-red-500/20 rounded w-full"></div>
                    <div className="h-2 bg-red-500/10 rounded w-0"></div>
                    <div className="text-xs text-red-400/50 font-mono">null</div>
                  </div>
                </div>

                {/* Component 2: Error state */}
                <div className="border border-orange-500/30 rounded-xl p-6 bg-orange-500/5 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/5" style={{ animation: 'pulse 2.3s ease-in-out infinite' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="text-orange-400 text-lg">⚠️</div>
                    <div className="h-3 bg-orange-500/40 rounded w-16"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-orange-500/20 rounded w-full"></div>
                    <div className="h-2 bg-orange-500/20 rounded w-3/4"></div>
                    <div className="text-xs text-orange-400/60 font-mono">Error 500</div>
                  </div>
                </div>

                {/* Component 3: Loading forever */}
                <div className="border border-yellow-500/30 rounded-xl p-6 bg-yellow-500/5 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-yellow-500/5" style={{ animation: 'pulse 2.6s ease-in-out infinite' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-5 h-5 rounded-full border-2 border-yellow-500/40 border-t-yellow-500/80 animate-spin"></div>
                    <div className="h-3 bg-yellow-500/30 rounded w-20"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-yellow-500/15 rounded w-full"></div>
                    <div className="h-2 bg-yellow-500/15 rounded w-2/3"></div>
                  </div>
                </div>

                {/* Component 4: Broken layout */}
                <div className="border border-red-500/30 rounded-xl p-6 bg-red-500/5 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/5 overflow-hidden" style={{ animation: 'pulse 2.9s ease-in-out infinite' }}>
                  <div className="flex items-center gap-2 mb-3 transform -rotate-2">
                    <div className="w-4 h-4 bg-red-500/40 rounded"></div>
                    <div className="h-3 bg-red-500/30 rounded w-24"></div>
                  </div>
                  <div className="space-y-2 transform translate-x-2">
                    <div className="h-2 bg-red-500/20 rounded w-full"></div>
                    <div className="h-2 bg-red-500/20 rounded w-full"></div>
                  </div>
                </div>

                {/* Component 5: Undefined state */}
                <div className="border border-red-500/30 rounded-xl p-6 bg-red-500/5 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-red-500/5" style={{ animation: 'pulse 3.2s ease-in-out infinite' }}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-6 h-6 rounded bg-red-500/20"></div>
                    <div className="h-3 bg-red-500/20 rounded w-16"></div>
                  </div>
                  <div className="text-xs text-red-400/50 font-mono space-y-1">
                    <div>undefined</div>
                    <div className="h-2 bg-red-500/10 rounded w-full"></div>
                  </div>
                </div>

                {/* Component 6: Conflicting data */}
                <div className="border border-orange-500/30 rounded-xl p-6 bg-orange-500/5 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-orange-500/5 relative" style={{ animation: 'pulse 3.5s ease-in-out infinite' }}>
                  <div className="absolute top-2 right-2 text-orange-400 text-xs">❌</div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-5 h-5 bg-orange-500/30 rounded"></div>
                    <div className="h-3 bg-orange-500/40 rounded w-20"></div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 bg-orange-500/25 rounded w-full"></div>
                    <div className="h-2 bg-orange-500/15 rounded w-2/3 line-through opacity-40"></div>
                  </div>
                </div>
              </div>
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance leading-tight">
              Your prototype works just enough to demo…
            </h2>
            <p className="text-3xl md:text-5xl lg:text-6xl font-bold text-red-400 text-balance leading-tight">
              …but not enough to ship.
            </p>
          </div>
        </div>
      </section>

      {/* Slide 4 - The Limbo Map */}
      <section className="h-screen flex items-center justify-center relative snap-start bg-gradient-to-b from-black via-[#0a0a0a] to-[#020617]">
        <div className="max-w-6xl mx-auto px-6">
          <div className={`flex flex-col items-center justify-center h-full pt-32 md:pt-40 transition-all duration-700 ${currentSlide >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            {/* Visual: Journey map - ENLARGED */}
            <div className="mb-16 relative py-16 w-full max-w-4xl">
              <div className="flex items-center justify-between relative">
                {/* Prototype */}
                <div className={`flex flex-col items-center z-10 transition-all duration-500 delay-100 ${currentSlide >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-green-500/20 border-4 border-green-500 flex items-center justify-center mb-6 shadow-lg shadow-green-500/20">
                    <span className="text-4xl md:text-5xl">✓</span>
                  </div>
                  <span className="text-xl md:text-2xl font-semibold">Prototype</span>
                </div>

                {/* The Void */}
                <div className="flex-1 relative mx-8 md:mx-12">
                  <div className="h-1 bg-gradient-to-r from-green-500/50 via-red-500/50 to-blue-500/30 w-full"></div>
                  <div className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 delay-300 ${currentSlide >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                    <div className="relative">
                      <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-red-500/20 border-4 border-red-500 animate-pulse shadow-lg shadow-red-500/30"></div>
                      <div className="absolute -bottom-14 md:-bottom-16 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                        <span className="text-base md:text-lg font-bold text-red-400">You are here</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Production */}
                <div className={`flex flex-col items-center z-10 opacity-40 transition-all duration-500 delay-200 ${currentSlide >= 3 ? 'opacity-40 scale-100' : 'opacity-0 scale-90'}`}>
                  <div className="w-28 h-28 md:w-32 md:h-32 rounded-full bg-blue-500/20 border-4 border-blue-500 border-dashed flex items-center justify-center mb-6 shadow-lg shadow-blue-500/10">
                    <span className="text-4xl md:text-5xl">?</span>
                  </div>
                  <span className="text-xl md:text-2xl font-semibold">Production</span>
                </div>
              </div>
            </div>

            <div className="text-center space-y-6 max-w-4xl">
              <h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight transition-all duration-500 delay-500 ${currentSlide >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                You thought you were 80% done.
              </h2>
              <p className={`text-3xl md:text-5xl lg:text-6xl font-bold text-red-400 text-balance leading-tight transition-all duration-500 delay-700 ${currentSlide >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                You're stuck at 40%.
              </p>
              <p className={`text-xl md:text-2xl text-slate-300 text-balance mt-4 transition-all duration-500 delay-900 ${currentSlide >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                AI can't bridge that gap for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Slide 5 - The Realization */}
      <section className="h-screen flex items-center justify-center relative snap-start bg-gradient-to-b from-[#020617] via-[#0a0a0a] to-black">
        <div className="max-w-5xl mx-auto px-6">
          <div className={`flex flex-col items-center justify-center h-full transition-all duration-700 ${currentSlide >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="space-y-16 text-center">
              <div className="space-y-8">
                <p className={`text-xl md:text-3xl lg:text-4xl text-slate-400 text-balance transition-all duration-500 delay-100 ${currentSlide >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                  Traditional developers don't understand your AI stack.
                </p>
                <p className={`text-xl md:text-3xl lg:text-4xl text-slate-400 text-balance transition-all duration-500 delay-300 ${currentSlide >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                  AI tools don't understand your business logic.
                </p>
              </div>

              <h2 className={`text-5xl md:text-7xl lg:text-8xl font-bold text-balance leading-tight transition-all duration-500 delay-500 ${currentSlide >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}`}>
                You need someone who speaks both languages.
              </h2>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

