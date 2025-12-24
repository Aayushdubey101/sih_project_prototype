import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [cart, setCart] = useState<string[]>([]);

  const categories = [
    { id: "all", name: "All Products", icon: "fas fa-th-large" },
    { id: "textiles", name: "Textiles", icon: "fas fa-tshirt" },
    { id: "jewelry", name: "Jewelry", icon: "fas fa-gem" },
    { id: "pottery", name: "Pottery", icon: "fas fa-vase" },
    { id: "woodcraft", name: "Wood Craft", icon: "fas fa-tree" },
    { id: "metalwork", name: "Metal Work", icon: "fas fa-hammer" }
  ];

  const products = [
    {
      id: "dokra-elephant",
      name: "Dokra Elephant Figurine",
      artisan: "Ravi Mahato",
      tribe: "Bhumij Tribe",
      price: 2500,
      originalPrice: 3000,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "metalwork",
      verified: true,
      description: "Traditional lost-wax casting technique",
      rating: 4.8,
      reviews: 24,
      inStock: true
    },
    {
      id: "sohrai-painting",
      name: "Sohrai Wall Art",
      artisan: "Bua Devi",
      tribe: "Kurmi Tribe", 
      price: 4500,
      originalPrice: 5500,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "textiles",
      verified: true,
      description: "Traditional harvest festival art",
      rating: 4.9,
      reviews: 31,
      inStock: true
    },
    {
      id: "bamboo-basket",
      name: "Handwoven Bamboo Basket",
      artisan: "Suraj Oraon",
      tribe: "Oraon Tribe",
      price: 1200,
      originalPrice: 1500,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "woodcraft", 
      verified: true,
      description: "Eco-friendly storage solution",
      rating: 4.6,
      reviews: 18,
      inStock: true
    },
    {
      id: "silver-necklace",
      name: "Traditional Silver Necklace",
      artisan: "Kamla Devi",
      tribe: "Santhal Tribe",
      price: 8500,
      originalPrice: 10000,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "jewelry",
      verified: true,
      description: "Handcrafted with traditional motifs",
      rating: 4.7,
      reviews: 12,
      inStock: false
    },
    {
      id: "terracotta-pot",
      name: "Decorative Terracotta Pot",
      artisan: "Gopal Kumhar",
      tribe: "Kumhar Community",
      price: 800,
      originalPrice: 1000,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "pottery",
      verified: true,
      description: "Hand-thrown traditional pottery",
      rating: 4.5,
      reviews: 9,
      inStock: true
    },
    {
      id: "tussar-silk-saree",
      name: "Tussar Silk Saree",
      artisan: "Meera Khatun",
      tribe: "Muslim Weaver Community",
      price: 12000,
      originalPrice: 15000,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "textiles",
      verified: true,
      description: "Premium quality tussar silk",
      rating: 4.9,
      reviews: 27,
      inStock: true
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.artisan.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.tribe.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (productId: string) => {
    setCart(prev => [...prev, productId]);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(id => id !== productId));
  };

  const isInCart = (productId: string) => cart.includes(productId);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="marketplace-title">
              🛍️ Tribal Artisan Marketplace
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Authentic handcrafted products directly from Jharkhand's talented tribal artisans
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex-1 max-w-md">
                <Input
                  placeholder="Search products, artisans, or tribes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full"
                  data-testid="search-input"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">Cart:</span>
                <Badge variant="secondary" data-testid="cart-count">
                  {cart.length} items
                </Badge>
                <Button variant="outline" data-testid="view-cart-btn">
                  <i className="fas fa-shopping-cart mr-2"></i>
                  View Cart
                </Button>
              </div>
            </div>
          </div>

          {/* Category Filters */}
          <div className="mb-8">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2"
                  data-testid={`category-${category.id}`}
                >
                  <i className={category.icon}></i>
                  {category.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="p-0">
                  <div 
                    className="h-48 bg-cover bg-center rounded-t-lg"
                    style={{ backgroundImage: `url(${product.image})` }}
                  >
                    <div className="h-full bg-black/20 rounded-t-lg flex items-start justify-between p-3">
                      {product.verified && (
                        <Badge className="bg-green-600">
                          <i className="fas fa-shield-alt mr-1"></i>
                          Verified
                        </Badge>
                      )}
                      {!product.inStock && (
                        <Badge variant="destructive">Out of Stock</Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                    
                    <div className="text-sm">
                      <p><strong>Artisan:</strong> {product.artisan}</p>
                      <p><strong>Community:</strong> {product.tribe}</p>
                    </div>

                    <div className="flex items-center gap-2">
                      <div className="flex items-center text-yellow-500">
                        <i className="fas fa-star mr-1"></i>
                        <span className="text-sm">{product.rating}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">({product.reviews} reviews)</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-lg font-bold text-primary">₹{product.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
                      <Badge variant="secondary" className="text-xs">
                        {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                      </Badge>
                    </div>

                    <div className="flex gap-2 pt-2">
                      {product.inStock ? (
                        <>
                          {isInCart(product.id) ? (
                            <Button 
                              variant="outline" 
                              className="flex-1"
                              onClick={() => removeFromCart(product.id)}
                              data-testid={`remove-cart-${product.id}`}
                            >
                              <i className="fas fa-check mr-2"></i>
                              Added
                            </Button>
                          ) : (
                            <Button 
                              className="flex-1"
                              onClick={() => addToCart(product.id)}
                              data-testid={`add-cart-${product.id}`}
                            >
                              <i className="fas fa-cart-plus mr-2"></i>
                              Add to Cart
                            </Button>
                          )}
                          <Button variant="outline" size="icon" data-testid={`wishlist-${product.id}`}>
                            <i className="fas fa-heart"></i>
                          </Button>
                        </>
                      ) : (
                        <Button disabled className="flex-1">
                          <i className="fas fa-times mr-2"></i>
                          Out of Stock
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Artisan Spotlight */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Artisan Spotlight</CardTitle>
              <CardDescription>Meet the talented creators behind these beautiful products</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-3"></div>
                  <h4 className="font-semibold">Bua Devi</h4>
                  <p className="text-sm text-muted-foreground mb-2">Sohrai Artist, Kurmi Tribe</p>
                  <Badge variant="secondary">Featured Artist</Badge>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-secondary to-accent rounded-full mx-auto mb-3"></div>
                  <h4 className="font-semibold">Ravi Mahato</h4>
                  <p className="text-sm text-muted-foreground mb-2">Dokra Craftsman, Bhumij Tribe</p>
                  <Badge variant="secondary">Master Craftsman</Badge>
                </div>
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-accent to-primary rounded-full mx-auto mb-3"></div>
                  <h4 className="font-semibold">Meera Khatun</h4>
                  <p className="text-sm text-muted-foreground mb-2">Silk Weaver, Muslim Community</p>
                  <Badge variant="secondary">Heritage Keeper</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trust Badges */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="text-center p-4">
              <i className="fas fa-shield-alt text-3xl text-green-600 mb-2"></i>
              <h4 className="font-semibold">Verified Artisans</h4>
              <p className="text-sm text-muted-foreground">Directly from authentic creators</p>
            </Card>
            <Card className="text-center p-4">
              <i className="fas fa-shipping-fast text-3xl text-blue-600 mb-2"></i>
              <h4 className="font-semibold">Safe Delivery</h4>
              <p className="text-sm text-muted-foreground">Secure packaging and tracking</p>
            </Card>
            <Card className="text-center p-4">
              <i className="fas fa-undo text-3xl text-orange-600 mb-2"></i>
              <h4 className="font-semibold">Easy Returns</h4>
              <p className="text-sm text-muted-foreground">30-day return policy</p>
            </Card>
            <Card className="text-center p-4">
              <i className="fas fa-heart text-3xl text-red-600 mb-2"></i>
              <h4 className="font-semibold">Impact Purchase</h4>
              <p className="text-sm text-muted-foreground">Supporting tribal communities</p>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}