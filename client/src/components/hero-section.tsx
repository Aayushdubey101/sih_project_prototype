import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

export function HeroSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      ref={targetRef}
      data-testid="hero-section"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 parallax-bg" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/60"></div>
      </div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 opacity-20">
        <i className="fas fa-tree text-6xl text-white float-animation"></i>
      </div>
      <div className="absolute bottom-20 right-10 opacity-20">
        <i className="fas fa-mountain text-4xl text-white float-animation" style={{animationDelay: "2s"}}></i>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <div className={`fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h1 className="text-5xl md:text-7xl font-bold font-serif mb-6 hero-text-shadow" data-testid="hero-title">
            Discover Jharkhand
          </h1>
          <p className="text-xl md:text-2xl mb-8 hero-text-shadow max-w-3xl mx-auto font-light" data-testid="hero-subtitle">
            Journey through the Land of Forests - Where ancient tribal culture meets pristine wilderness
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold transition-all hover-lift flex items-center gap-2 pulse-glow" data-testid="button-explore">
              <i className="fas fa-compass"></i>
              Explore Destinations
            </button>
            <button className="px-8 py-4 glass-morphism text-white rounded-full font-semibold hover:bg-white/20 transition-all hover-lift flex items-center gap-2" data-testid="button-virtual-tour">
              <i className="fas fa-play"></i>
              Watch Virtual Tour
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce" data-testid="scroll-indicator">
        <i className="fas fa-chevron-down text-2xl"></i>
      </div>
    </section>
  );
}
