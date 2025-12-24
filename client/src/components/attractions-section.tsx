import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { TourismMap } from "./tourism-map";
import dassamFallsImage from "@assets/Dassam falls_1757522296916.jpg";
import hundruFallsImage from "@assets/Hundru falls_1757522296918.jpg";
import jonhaFallsImage from "@assets/Jonha falls_1757522296919.jpg";
import lodhWaterfallsImage from "@assets/Lodh waterfalls_1757522296921.jpg";
import parashnathImage from "@assets/Parashnath_1757522296922.jpg";
import netarhatImage from "@assets/Netarhat_1757522307929.jpg";

const waterfalls = [
  {
    name: "Dassam Falls",
    description: "144-meter mesmerizing cascade on Kanchi River",
    location: "Photography Paradise",
    image: dassamFallsImage,
    icon: "fas fa-camera",
    iconColor: "text-primary"
  },
  {
    name: "Hundru Falls",
    description: "98-meter cascade near Ranchi, perfect for adventure activities",
    location: "Near Ranchi",
    image: hundruFallsImage,
    icon: "fas fa-map-marker-alt",
    iconColor: "text-primary"
  },
  {
    name: "Jonha Falls",
    description: "Sacred 43-meter falls where Buddha meditated",
    location: "Sacred Site",
    image: jonhaFallsImage,
    icon: "fas fa-praying-hands",
    iconColor: "text-accent"
  },
  {
    name: "Lodh Waterfall",
    description: "Highest waterfall in Jharkhand at 450+ feet",
    location: "Highest Falls",
    image: lodhWaterfallsImage,
    icon: "fas fa-trophy",
    iconColor: "text-secondary"
  }
];

const hillStations = [
  {
    name: "Netarhat",
    description: "Known as the 'Queen of Chotanagpur', Netarhat offers breathtaking sunrise and sunset views with its cool climate and panoramic vistas.",
    image: netarhatImage,
    tags: ["Cool Climate", "Scenic Views"],
    gradient: "bg-gradient-to-br from-primary/10 to-secondary/10"
  },
  {
    name: "Parasnath Hills",
    description: "Jharkhand's highest peak and a sacred pilgrimage site for Jains, where Lord Parsvanath attained nirvana.",
    image: parashnathImage,
    tags: ["Sacred Site", "Highest Peak"],
    gradient: "bg-gradient-to-br from-accent/10 to-primary/10"
  }
];

export function AttractionsSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      id="attractions" 
      className="py-20 bg-background"
      ref={targetRef}
      data-testid="attractions-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" data-testid="attractions-title">
            Natural Wonders
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Immerse yourself in Jharkhand's breathtaking landscapes, from thundering waterfalls to serene hill stations
          </p>
        </div>
        
        {/* Waterfall Gallery */}
        <div className="mb-20">
          <h3 className={`text-3xl font-bold text-center mb-12 fade-in ${isIntersecting ? 'visible' : ''}`}>
            Magnificent Waterfalls
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {waterfalls.map((waterfall, index) => (
              <div 
                key={waterfall.name}
                className={`group hover-lift fade-in image-hover-zoom ${isIntersecting ? 'visible' : ''}`}
                style={{animationDelay: `${index * 0.1}s`}}
                data-testid={`waterfall-card-${waterfall.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="bg-card rounded-2xl overflow-hidden shadow-lg">
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={waterfall.image} 
                      alt={waterfall.name} 
                      className="w-full h-full object-cover" 
                      data-testid={`img-${waterfall.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                  </div>
                  <div className="p-6">
                    <h4 className="text-xl font-bold mb-2" data-testid={`title-${waterfall.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {waterfall.name}
                    </h4>
                    <p className="text-muted-foreground mb-4" data-testid={`desc-${waterfall.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {waterfall.description}
                    </p>
                    <div className={`flex items-center gap-2 ${waterfall.iconColor}`}>
                      <i className={waterfall.icon}></i>
                      <span className="text-sm">{waterfall.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Hill Stations */}
        <div className="mb-20">
          <h3 className={`text-3xl font-bold text-center mb-12 fade-in ${isIntersecting ? 'visible' : ''}`}>
            Serene Hill Stations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {hillStations.map((station, index) => (
              <div 
                key={station.name}
                className={`fade-in ${isIntersecting ? 'visible' : ''}`}
                style={{animationDelay: `${index * 0.2}s`}}
                data-testid={`hill-station-${station.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className={`${station.gradient} rounded-2xl p-8 hover-lift`}>
                  <div className="h-64 mb-6 rounded-xl overflow-hidden image-hover-zoom">
                    <img 
                      src={station.image} 
                      alt={station.name} 
                      className="w-full h-full object-cover" 
                      data-testid={`img-${station.name.toLowerCase().replace(/\s+/g, '-')}`}
                    />
                  </div>
                  <h4 className="text-2xl font-bold mb-4" data-testid={`title-${station.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {station.name}
                  </h4>
                  <p className="text-muted-foreground mb-4" data-testid={`desc-${station.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {station.description}
                  </p>
                  <div className="flex items-center gap-4">
                    {station.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-sm ${tagIndex === 0 ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'}`}
                        data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Interactive Map Section */}
        <div className={`text-center fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="interactive-map-section">
          <h3 className="text-3xl font-bold mb-8">Explore Interactive Map</h3>
          <div className="bg-card rounded-2xl p-8 shadow-lg glass-morphism">
            <div className="mb-4">
              <h4 className="text-xl font-bold mb-2">Interactive Tourist Map</h4>
              <p className="text-muted-foreground mb-4">Click on markers to explore destinations</p>
            </div>
            <TourismMap />
          </div>
        </div>
      </div>
    </section>
  );
}
