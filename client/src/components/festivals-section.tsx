import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const mainFestivals = [
  {
    name: "Sarhul Festival",
    description: "The most significant tribal festival marking the new year and celebrating spring when sal trees bloom with new flowers.",
    image: "https://pixabay.com/get/gd3994525969952ca683f6ea0b6ff01b8f266be01de02621e313b874c64b450aed6efe778517c5991071afbdd4cca388e5c9ebbdb7a559a45164c32e40c4ae733_1280.jpg",
    details: [
      { icon: "fas fa-calendar-alt", text: "March - April (When Sal trees bloom)", color: "text-primary" },
      { icon: "fas fa-leaf", text: "Worship of nature and village deities", color: "text-secondary" },
      { icon: "fas fa-music", text: "Traditional dances and folk songs", color: "text-accent" }
    ]
  },
  {
    name: "Karma Festival",
    description: "Honoring the Karma tree and worshipping Karam devta, the god of power and youthfulness.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=600",
    details: [
      { icon: "fas fa-moon", text: "11th day of Bhadra month", color: "text-primary" },
      { icon: "fas fa-tree", text: "Sacred Karma tree worship", color: "text-secondary" },
      { icon: "fas fa-users", text: "Community singing and dancing", color: "text-accent" }
    ]
  }
];

const festivalCalendar = [
  { name: "Chhath Puja", time: "Oct-Nov", description: "Sun worship at riverbanks", icon: "fas fa-sun", color: "text-yellow-300" },
  { name: "Kali Puja", time: "Oct-Nov", description: "Goddess Kali worship", icon: "fas fa-fire", color: "text-orange-400" },
  { name: "Tusu Parab", time: "Dec-Jan", description: "Harvest festival", icon: "fas fa-heart", color: "text-red-400" }
];

export function FestivalsSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      id="festivals" 
      className="py-20 gradient-tribal text-white"
      ref={targetRef}
      data-testid="festivals-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" data-testid="festivals-title">
            Vibrant Festivals
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Immerse yourself in the colorful celebrations that mark the rhythm of tribal life
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {mainFestivals.map((festival, index) => (
            <div 
              key={festival.name}
              className={`glass-morphism rounded-2xl p-8 hover-lift fade-in ${isIntersecting ? 'visible' : ''}`}
              style={{animationDelay: `${index * 0.3}s`}}
              data-testid={`festival-${festival.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="h-64 mb-6 rounded-xl overflow-hidden image-hover-zoom">
                <img 
                  src={festival.image} 
                  alt={festival.name} 
                  className="w-full h-full object-cover" 
                  data-testid={`img-${festival.name.toLowerCase().replace(/\s+/g, '-')}`}
                />
              </div>
              <h3 className="text-3xl font-bold mb-4" data-testid={`title-${festival.name.toLowerCase().replace(/\s+/g, '-')}`}>
                {festival.name}
              </h3>
              <p className="opacity-90 mb-6" data-testid={`desc-${festival.name.toLowerCase().replace(/\s+/g, '-')}`}>
                {festival.description}
              </p>
              <div className="space-y-3">
                {festival.details.map((detail, detailIndex) => (
                  <div 
                    key={detailIndex}
                    className="flex items-center gap-3"
                    data-testid={`detail-${detailIndex}`}
                  >
                    <i className={`${detail.icon} ${detail.color}`}></i>
                    <span>{detail.text}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Festival Timeline */}
        <div className={`fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="festival-calendar">
          <h3 className="text-3xl font-bold text-center mb-12">Festival Calendar</h3>
          <div className="bg-black/20 rounded-2xl p-8 backdrop-blur-lg">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {festivalCalendar.map((item, index) => (
                <div 
                  key={item.name}
                  className="text-center"
                  data-testid={`calendar-${item.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${item.icon} text-3xl ${item.color}`}></i>
                  </div>
                  <h4 className="text-xl font-bold mb-2" data-testid={`calendar-title-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.name}
                  </h4>
                  <p className="text-sm opacity-80" data-testid={`calendar-desc-${item.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {item.time} | {item.description}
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
