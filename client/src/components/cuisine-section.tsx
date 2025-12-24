import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

const dishes = [
  {
    name: "Dhuska & Ghugni",
    description: "Deep-fried rice flour pancakes served with black chickpea curry",
    image: "https://pixabay.com/get/g5b7c0576e7436c114e2c545abe24fd24b742b780fe84510a037cfca781fdc6748a3389bc97bbacb74d34726c00ab21eabd146329712c8058bba47a2ee1aa1df3_1280.jpg",
    tag: "Signature Dish",
    tagColor: "bg-primary/20 text-primary"
  },
  {
    name: "Chilka Roti",
    description: "Rice flour bread served with chutneys and vegetables",
    image: "https://pixabay.com/get/gdca46c54d5d4af2f99c5ba923bbbc5f6968f4529b7108dd443976f0d75177e94dd9f819a875405a652a7de01ed20344c2efcbf9b38e5bc6160bef2bea317b72b_1280.jpg",
    tag: "Staple Food",
    tagColor: "bg-secondary/20 text-secondary"
  },
  {
    name: "Rugda Curry",
    description: "Special mushroom dish made from rare forest mushrooms",
    image: "https://pixabay.com/get/gdca46c54d5d4af2f99c5ba923bbbc5f6968f4529b7108dd443976f0d75177e94dd9f819a875405a652a7de01ed20344c2efcbf9b38e5bc6160bef2bea317b72b_1280.jpg",
    tag: "Seasonal Delicacy",
    tagColor: "bg-accent/20 text-accent"
  }
];

const ingredients = [
  { name: "Wild Plants", description: "Forest vegetables and herbs", icon: "fas fa-seedling", color: "bg-primary/20 text-primary" },
  { name: "Handia", description: "Traditional rice beer", icon: "fas fa-wine-bottle", color: "bg-secondary/20 text-secondary" },
  { name: "Red Ant Chutney", description: "Unique tribal delicacy", icon: "fas fa-bug", color: "bg-accent/20 text-accent" },
  { name: "Clay Pot Cooking", description: "Traditional earthenware", icon: "fas fa-mortar-pestle", color: "bg-primary/20 text-primary" }
];

export function CuisineSection() {
  const { targetRef, isIntersecting } = useIntersectionObserver();

  return (
    <section 
      className="py-20 bg-background"
      ref={targetRef}
      data-testid="cuisine-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 fade-in ${isIntersecting ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4" data-testid="cuisine-title">
            Traditional Cuisine
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Savor the authentic flavors of tribal cuisine, cooked with love and tradition
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {dishes.map((dish, index) => (
            <div 
              key={dish.name}
              className={`bg-card rounded-2xl p-6 hover-lift fade-in ${isIntersecting ? 'visible' : ''}`}
              style={{animationDelay: `${index * 0.2}s`}}
              data-testid={`dish-${dish.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="h-48 mb-4 rounded-xl overflow-hidden image-hover-zoom">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-full h-full object-cover" 
                  data-testid={`img-${dish.name.toLowerCase().replace(/\s+/g, '-')}`}
                />
              </div>
              <h4 className="text-xl font-bold mb-3" data-testid={`title-${dish.name.toLowerCase().replace(/\s+/g, '-')}`}>
                {dish.name}
              </h4>
              <p className="text-muted-foreground mb-4" data-testid={`desc-${dish.name.toLowerCase().replace(/\s+/g, '-')}`}>
                {dish.description}
              </p>
              <span 
                className={`px-3 py-1 rounded-full text-sm ${dish.tagColor}`}
                data-testid={`tag-${dish.tag.toLowerCase().replace(/\s+/g, '-')}`}
              >
                {dish.tag}
              </span>
            </div>
          ))}
        </div>
        
        {/* Unique Ingredients */}
        <div className={`fade-in ${isIntersecting ? 'visible' : ''}`} data-testid="unique-ingredients">
          <h3 className="text-3xl font-bold text-center mb-12">Unique Ingredients</h3>
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
              {ingredients.map((ingredient, index) => (
                <div 
                  key={ingredient.name}
                  data-testid={`ingredient-${ingredient.name.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${ingredient.color}`}>
                    <i className={`${ingredient.icon} text-2xl`}></i>
                  </div>
                  <h5 className="font-bold mb-2" data-testid={`ingredient-title-${ingredient.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {ingredient.name}
                  </h5>
                  <p className="text-sm text-muted-foreground" data-testid={`ingredient-desc-${ingredient.name.toLowerCase().replace(/\s+/g, '-')}`}>
                    {ingredient.description}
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
