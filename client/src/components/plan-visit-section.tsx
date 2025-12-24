import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const travelInfo: {
  title: string;
  icon: string;
  items: {
    icon?: string;
    title: string;
    description: string;
  }[];
}[] = [
  {
    title: "Best Time to Visit",
    icon: "fas fa-calendar-alt text-primary",
    items: [
      { icon: "fas fa-snowflake text-primary", title: "October - March", description: "Perfect weather for sightseeing and outdoor activities" },
      { icon: "fas fa-sun text-secondary", title: "March - April", description: "Spring season with Sarhul festival celebrations" }
    ]
  },
  {
    title: "How to Reach",
    icon: "fas fa-plane text-accent",
    items: [
      { title: "By Air", description: "Birsa Munda Airport, Ranchi (Major gateway)" },
      { title: "By Rail", description: "Ranchi, Jamshedpur, Dhanbad - Major railway stations" },
      { title: "By Road", description: "Well-connected highways from major cities" }
    ]
  }
];

const travelPackages = [
  {
    name: "Waterfall Trail",
    price: "₹8,999",
    duration: "3 Days",
    description: "Hundru, Dassam, Jonha Falls",
    tags: ["Adventure", "Photography"]
  },
  {
    name: "Cultural Heritage",
    price: "₹12,999",
    duration: "5 Days",
    description: "Tribal villages, festivals, crafts",
    tags: ["Culture", "Heritage"]
  },
  {
    name: "Wildlife Safari",
    price: "₹15,999",
    duration: "4 Days",
    description: "Betla, Dalma sanctuaries",
    tags: ["Wildlife", "Safari"]
  }
];

const contactInfo = [
  { icon: "fas fa-phone text-primary", title: "Call Us", detail: "+91 1800-XXX-XXXX" },
  { icon: "fas fa-envelope text-secondary", title: "Email", detail: "info@jharkhandtourism.gov.in" },
  { icon: "fas fa-map-marker-alt text-accent", title: "Visit Office", detail: "Tourism Bhawan, Ranchi" }
];

export function PlanVisitSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      id="plan" 
      className="py-20 gradient-nature text-white"
      ref={targetRef}
      data-testid="plan-visit-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" data-testid="plan-visit-title">
            Plan Your Journey
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Everything you need to know for an unforgettable Jharkhand adventure
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Travel Information */}
          <div className="space-y-8 fade-in">
            {travelInfo.map((info, index) => (
              <div 
                key={info.title}
                className={`glass-morphism rounded-2xl p-8 fade-in ${isIntersecting ? 'visible' : ''}`}
                style={{animationDelay: `${index * 0.2}s`}}
                data-testid={`travel-info-${info.title.toLowerCase().replace(/\s+/g, '-')}`}
              >
                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <i className={info.icon}></i>
                  {info.title}
                </h3>
                <div className="space-y-4">
                  {info.items.map((item, itemIndex) => (
                    <div 
                      key={itemIndex}
                      className="flex items-start gap-4"
                      data-testid={`info-item-${itemIndex}`}
                    >
                      {item.icon && (
                        <div className="w-12 h-12 bg-primary/30 rounded-xl flex items-center justify-center">
                          <i className={item.icon}></i>
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold mb-1">{item.title}</h4>
                        <p className="text-sm opacity-90">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          
          {/* Travel Packages */}
          <div className={`space-y-8 fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="travel-packages">
            <div className="glass-morphism rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Popular Travel Packages</h3>
              <div className="space-y-4">
                {travelPackages.map((pkg, index) => (
                  <div 
                    key={pkg.name}
                    className="bg-white/10 rounded-xl p-4"
                    data-testid={`package-${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold" data-testid={`package-name-${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        {pkg.name}
                      </h4>
                      <span className="text-primary font-bold" data-testid={`package-price-${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}>
                        {pkg.price}
                      </span>
                    </div>
                    <p className="text-sm opacity-90 mb-3" data-testid={`package-desc-${pkg.name.toLowerCase().replace(/\s+/g, '-')}`}>
                      {pkg.duration} | {pkg.description}
                    </p>
                    <div className="flex gap-2">
                      {pkg.tags.map((tag, tagIndex) => (
                        <span 
                          key={tagIndex}
                          className={`px-2 py-1 rounded text-xs ${tagIndex === 0 ? 'bg-primary/30' : tagIndex === 1 ? 'bg-secondary/30' : 'bg-accent/30'}`}
                          data-testid={`package-tag-${tag.toLowerCase()}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              
              <button 
                className="w-full mt-6 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-semibold transition-colors"
                data-testid="button-book-now"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
        
        {/* Contact Information */}
        <div className={`mt-16 text-center fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="contact-info">
          <div className="glass-morphism rounded-2xl p-8 max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold mb-8">Need Help Planning?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {contactInfo.map((contact, index) => (
                <div 
                  key={contact.title}
                  data-testid={`contact-${contact.title.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="w-16 h-16 bg-primary/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <i className={contact.icon + " text-2xl"}></i>
                  </div>
                  <h4 className="font-bold mb-2" data-testid={`contact-title-${contact.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {contact.title}
                  </h4>
                  <p className="text-sm opacity-90" data-testid={`contact-detail-${contact.title.toLowerCase().replace(/\s+/g, '-')}`}>
                    {contact.detail}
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
