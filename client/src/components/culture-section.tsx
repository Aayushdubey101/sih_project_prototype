import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const culturalFeatures = [
  {
    icon: "fas fa-users",
    title: "32+ Tribal Communities",
    description: "Each community maintains distinct languages, customs, and cultural practices passed down through generations.",
    color: "bg-primary/20 text-primary"
  },
  {
    icon: "fas fa-palette",
    title: "Traditional Arts & Crafts",
    description: "Discover bamboo crafts, pitkar paintings, dokra art, and intricate woodwork created by skilled tribal artisans.",
    color: "bg-secondary/20 text-secondary"
  },
  {
    icon: "fas fa-language",
    title: "Ancient Languages",
    description: "Explore the linguistic diversity with languages like Mundari, Oraon, Santhali, and Ho.",
    color: "bg-accent/20 text-accent"
  }
];

const dances = [
  {
    name: "Chhau Dance",
    description: "The famous Seraikela school of Chhau dance, performed during Sun Festival with intricate masks and warrior movements.",
    image: "https://images.unsplash.com/photo-1524863479829-916d8e77f114?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    feature: "Masked Dance Drama",
    icon: "fas fa-theater-masks",
    gradient: "bg-gradient-to-br from-primary/10 to-accent/10",
    iconColor: "text-primary"
  },
  {
    name: "Santhal Dance",
    description: "Community performances during festivals showcasing unity, with dancers adorned in natural decorations.",
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    feature: "Nature-Inspired",
    icon: "fas fa-leaf",
    gradient: "bg-gradient-to-br from-secondary/10 to-primary/10",
    iconColor: "text-secondary"
  },
  {
    name: "Karma Dance",
    description: "Sacred dance performed with Karma tree branch, accompanied by traditional folk instruments.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    feature: "Sacred Ritual",
    icon: "fas fa-tree",
    gradient: "bg-gradient-to-br from-accent/10 to-secondary/10",
    iconColor: "text-accent"
  }
];

const crafts = [
  { name: "Bamboo Crafts", description: "Sustainable furniture, baskets, and decorative items", icon: "fas fa-seedling", color: "bg-primary/20 text-primary" },
  { name: "Pitkar Paintings", description: "Traditional wall paintings with natural pigments", icon: "fas fa-paint-brush", color: "bg-secondary/20 text-secondary" },
  { name: "Tribal Ornaments", description: "Handcrafted jewelry with cultural significance", icon: "fas fa-ring", color: "bg-accent/20 text-accent" },
  { name: "Dokra Craft", description: "Ancient metal casting technique", icon: "fas fa-hammer", color: "bg-primary/20 text-primary" }
];

export function CultureSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      id="culture" 
      className="py-20 bg-background"
      ref={targetRef}
      data-testid="culture-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" data-testid="culture-title">
            Rich Tribal Heritage
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience the vibrant cultures of Jharkhand's indigenous communities and their timeless traditions
          </p>
        </div>
        
        {/* Tribal Communities */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className={`fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="tribal-communities-image">
            <div className="relative">
              <div className="h-96 rounded-2xl overflow-hidden image-hover-zoom shadow-lg">
                <img 
                  src="https://pixabay.com/get/g97078390f3775ef9b462801e92c443064f9904f3dc3aaceb7fa91d25573b276a7d8bd12221bcc8c49555f5f929c1e80e634def5f03a5f6f6296a226578df28f7_1280.jpg" 
                  alt="Tribal communities in traditional dress" 
                  className="w-full h-full object-cover" 
                  data-testid="img-tribal-communities"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl"></div>
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <h3 className="text-3xl font-bold mb-4">Indigenous Communities</h3>
                <p className="text-lg opacity-90">
                  Meet the Mundas, Oraons, Santhals, and Hos - communities that have preserved their unique traditions for centuries.
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-8 fade-in">
            {culturalFeatures.map((feature, index) => (
              <div 
                key={feature.title}
                className={`bg-card rounded-2xl p-8 hover-lift fade-in ${isIntersecting ? 'visible' : ''}`}
                style={{animationDelay: `${index * 0.2}s`}}
                data-testid={`cultural-feature-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${feature.color}`}>
                    <i className={`${feature.icon} text-2xl`}></i>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold mb-3" data-testid={`title-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      {feature.title}
                    </h4>
                    <p className="text-muted-foreground" data-testid={`desc-${feature.title.toLowerCase().replace(/\s+/g, '-')}`}>
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Traditional Dances */}
        <div className="mb-20">
          <h3 className={`text-3xl font-bold text-center mb-12 fade-in ${isIntersecting ? 'visible' : ''}`}>
            Traditional Dance Forms
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {dances.map((dance, index) => (
              <div 
                key={dance.name}
                className={`${dance.gradient} rounded-2xl p-8 hover-lift fade-in ${isIntersecting ? 'visible' : ''}`}
                style={{animationDelay: `${index * 0.2}s`}}
                data-testid={`dance-${dance.name.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <div className="h-48 mb-6 rounded-xl overflow-hidden image-hover-zoom">
                  <img 
                    src={dance.image} 
                    alt={dance.name} 
                    className="w-full h-full object-cover" 
                    data-testid={`img-${dance.name.toLowerCase().replace(/\s+/g, '-')}`}
                  />
                </div>
                <h4 className="text-2xl font-bold mb-4" data-testid={`title-${dance.name.toLowerCase().replace(/\s+/g, '-')}`}>
                  {dance.name}
                </h4>
                <p className="text-muted-foreground mb-4" data-testid={`desc-${dance.name.toLowerCase().replace(/\s+/g, '-')}`}>
                  {dance.description}
                </p>
                <div className={`flex items-center gap-2 ${dance.iconColor}`}>
                  <i className={dance.icon}></i>
                  <span className="text-sm">{dance.feature}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Craft Showcase */}
        <div className={`fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="craft-showcase">
          <h3 className="text-3xl font-bold text-center mb-12">Traditional Crafts</h3>
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {crafts.map((craft, index) => (
                <div 
                  key={craft.name}
                  className="text-center"
                  data-testid={`craft-${craft.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${craft.color}`}>
                    <i className={`${craft.icon} text-2xl`}></i>
                  </div>
                  <h5 className="font-bold mb-2" data-testid={`craft-title-${craft.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {craft.name}
                  </h5>
                  <p className="text-sm text-muted-foreground" data-testid={`craft-desc-${craft.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {craft.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
