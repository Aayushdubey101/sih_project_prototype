import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

const wildlifeParks = [
  {
    name: "Betla National Park",
    description: "One of India's original nine tiger reserves, home to Bengal tigers, elephants, sloth bears, and diverse bird species.",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    tags: ["Tiger Reserve", "Since 1974"],
    feature: "Wildlife Safari Available",
    icon: "fas fa-paw",
    iconColor: "text-primary"
  },
  {
    name: "Dalma Wildlife Sanctuary",
    description: "Important elephant corridor in the Dalma Hills, also home to barking deer, sloth bears, and porcupines.",
    image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    tags: ["Elephant Corridor", "Hill Sanctuary"],
    feature: "Best for Elephant Watching",
    icon: "fas fa-binoculars",
    iconColor: "text-secondary"
  },
  {
    name: "Hazaribagh Wildlife Sanctuary",
    description: "Rich biodiversity sanctuary known for its bird species, sambhar deer, and scenic landscapes.",
    image: "https://images.unsplash.com/photo-1444464666168-49d633b86797?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    tags: ["Bird Watching", "Scenic Beauty"],
    feature: "300+ Bird Species",
    icon: "fas fa-dove",
    iconColor: "text-accent"
  }
];

const wildlifeStats = [
  { target: 8, label: "Wildlife Sanctuaries" },
  { target: 300, label: "Bird Species" },
  { target: 75, label: "Mammal Species" },
  { target: 40, label: "Forest Coverage %" }
];

function WildlifeStatCounter({ target, label, isVisible }: { target: number; label: string; isVisible: boolean }) {
  const count = useCounterAnimation(target, isVisible);
  
  return (
    <div>
      <div className="text-3xl font-bold counter" data-testid={`wildlife-counter-${label.toLowerCase().replace(/\s+/g, '-')}`}>
        {count}
      </div>
      <div className="opacity-90">{label}</div>
    </div>
  );
}

export function WildlifeSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      id="wildlife" 
      className="py-20 relative"
      ref={targetRef}
      data-testid="wildlife-section"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 parallax-bg" 
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80')"
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <div className={`text-center mb-16 fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" data-testid="wildlife-title">
            Wildlife & Nature Reserves
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Discover the incredible biodiversity of Jharkhand's protected forests and wildlife sanctuaries
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wildlifeParks.map((park, index) => (
            <div 
              key={park.name}
              className={`glass-morphism rounded-2xl p-6 hover-lift fade-in ${isIntersecting ? 'visible' : ''}`}
              style={{animationDelay: `${index * 0.2}s`}}
              data-testid={`wildlife-park-${park.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="h-48 mb-4 rounded-xl overflow-hidden image-hover-zoom">
                <img 
                  src={park.image} 
                  alt={park.name} 
                  className="w-full h-full object-cover" 
                  data-testid={`img-${park.name.toLowerCase().replace(/\s+/g, '-')}`}
                />
              </div>
              <h4 className="text-2xl font-bold mb-3" data-testid={`title-${park.name.toLowerCase().replace(/\s+/g, '-')}`}>
                {park.name}
              </h4>
              <p className="opacity-90 mb-4" data-testid={`desc-${park.name.toLowerCase().replace(/\s+/g, '-')}`}>
                {park.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {park.tags.map((tag, tagIndex) => (
                  <span 
                    key={tagIndex}
                    className={`px-3 py-1 rounded-full text-sm ${tagIndex === 0 ? 'bg-primary/30' : 'bg-secondary/30'}`}
                    data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className={`flex items-center gap-2 ${park.iconColor}`}>
                <i className={park.icon}></i>
                <span className="text-sm">{park.feature}</span>
              </div>
            </div>
          ))}
        </div>
        
        {/* Wildlife Statistics */}
        <div className={`mt-12 fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="wildlife-stats">
          <div className="glass-morphism rounded-2xl p-8">
            <h4 className="text-2xl font-bold text-center mb-8">Wildlife Statistics</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {wildlifeStats.map((stat, index) => (
                <WildlifeStatCounter 
                  key={index}
                  target={stat.target}
                  label={stat.label}
                  isVisible={isIntersecting}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
