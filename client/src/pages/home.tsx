import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { TourismMap } from "@/components/tourism-map";
import { FloatingChatbot } from "@/components/floating-chatbot";
import { Link } from "wouter";

export default function Home() {
  const quickStats = {
    destinationsVisited: 8,
    ecoScore: 85,
    carbonSaved: 12.5,
    nextTrip: "Netarhat Hills"
  };

  const featuredDestinations = [
    {
      name: "Dassam Falls",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      difficulty: "Easy",
      ecoRating: 4.8,
      quickFacts: ["144m height", "Best: Oct-Feb", "2hr from Ranchi"]
    },
    {
      name: "Parasnath Hills", 
      image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e",
      difficulty: "Moderate",
      ecoRating: 4.9,
      quickFacts: ["Highest peak", "Jain pilgrimage", "Spiritual journey"]
    },
    {
      name: "Tribal Villages",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      difficulty: "Easy",
      ecoRating: 5.0,
      quickFacts: ["Cultural immersion", "Art workshops", "Local cuisine"]
    }
  ];

  const recentActivities = [
    { type: "eco-challenge", title: "Completed Plastic-Free Challenge", points: 100, time: "2 days ago" },
    { type: "ar-preview", title: "Explored Hundru Falls in AR", points: 0, time: "1 week ago" },
    { type: "marketplace", title: "Purchased Dokra figurine", points: 25, time: "2 weeks ago" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-16">
        <HeroSection />
        
        {/* Smart Dashboard Content */}
        <section className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4" data-testid="dashboard-title">
                Your Jharkhand Journey
              </h2>
              <p className="text-xl text-muted-foreground">
                Personalized insights and recommendations for your next adventure
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              <Card>
                <CardContent className="text-center p-6">
                  <i className="fas fa-map-marker-alt text-3xl text-primary mb-2"></i>
                  <h3 className="text-2xl font-bold">{quickStats.destinationsVisited}</h3>
                  <p className="text-muted-foreground">Destinations Visited</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center p-6">
                  <i className="fas fa-leaf text-3xl text-green-600 mb-2"></i>
                  <h3 className="text-2xl font-bold">{quickStats.ecoScore}</h3>
                  <p className="text-muted-foreground">Eco Score</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center p-6">
                  <i className="fas fa-cloud text-3xl text-blue-600 mb-2"></i>
                  <h3 className="text-2xl font-bold">{quickStats.carbonSaved}kg</h3>
                  <p className="text-muted-foreground">Carbon Saved</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center p-6">
                  <i className="fas fa-route text-3xl text-purple-600 mb-2"></i>
                  <h3 className="text-lg font-bold">{quickStats.nextTrip}</h3>
                  <p className="text-muted-foreground">Next Planned Trip</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
              {/* Quick Trip Planner */}
              <Card>
                <CardHeader>
                  <CardTitle>🤖 Quick Trip Planner</CardTitle>
                  <CardDescription>Get AI-powered recommendations in seconds</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="outline" className="h-20 flex-col">
                      <i className="fas fa-water text-2xl text-blue-600 mb-1"></i>
                      <span className="text-sm">Waterfall Tour</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <i className="fas fa-mountain text-2xl text-green-600 mb-1"></i>
                      <span className="text-sm">Hill Stations</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <i className="fas fa-paw text-2xl text-orange-600 mb-1"></i>
                      <span className="text-sm">Wildlife Safari</span>
                    </Button>
                    <Button variant="outline" className="h-20 flex-col">
                      <i className="fas fa-palette text-2xl text-purple-600 mb-1"></i>
                      <span className="text-sm">Cultural Tour</span>
                    </Button>
                  </div>
                  <Link href="/trip-planner">
                    <Button className="w-full" data-testid="full-trip-planner-btn">
                      <i className="fas fa-magic mr-2"></i>
                      Launch Full AI Planner
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Activity</CardTitle>
                  <CardDescription>Your latest platform interactions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {recentActivities.map((activity, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center gap-3">
                          <i className={`fas ${
                            activity.type === 'eco-challenge' ? 'fa-leaf text-green-600' :
                            activity.type === 'ar-preview' ? 'fa-vr-cardboard text-blue-600' :
                            'fa-shopping-bag text-purple-600'
                          }`}></i>
                          <div>
                            <p className="font-medium text-sm">{activity.title}</p>
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                          </div>
                        </div>
                        {activity.points > 0 && (
                          <Badge variant="secondary">+{activity.points} pts</Badge>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Featured Destinations */}
            <Card className="mb-12">
              <CardHeader>
                <CardTitle>Featured Destinations</CardTitle>
                <CardDescription>Trending spots based on your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {featuredDestinations.map((destination, index) => (
                    <div key={index} className="group cursor-pointer">
                      <div 
                        className="h-48 bg-cover bg-center rounded-lg mb-4 group-hover:scale-105 transition-transform"
                        style={{ backgroundImage: `url(${destination.image})` }}
                      >
                        <div className="h-full bg-black/20 rounded-lg flex items-start justify-between p-4">
                          <Badge>{destination.difficulty}</Badge>
                          <div className="flex items-center text-white">
                            <i className="fas fa-leaf mr-1"></i>
                            <span className="text-sm">{destination.ecoRating}</span>
                          </div>
                        </div>
                      </div>
                      <h4 className="font-semibold mb-2">{destination.name}</h4>
                      <div className="space-y-1">
                        {destination.quickFacts.map((fact, factIndex) => (
                          <p key={factIndex} className="text-sm text-muted-foreground">• {fact}</p>
                        ))}
                      </div>
                      <div className="mt-3 flex gap-2">
                        <Link href="/ar-preview">
                          <Button size="sm" variant="outline" className="flex-1">
                            <i className="fas fa-vr-cardboard mr-1"></i>
                            AR Preview
                          </Button>
                        </Link>
                        <Link href="/trip-planner">
                          <Button size="sm" className="flex-1">
                            <i className="fas fa-route mr-1"></i>
                            Plan Trip
                          </Button>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Platform Module Shortcuts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Link href="/eco-challenge">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="text-center p-6">
                    <i className="fas fa-leaf text-4xl text-green-600 mb-3"></i>
                    <h3 className="font-semibold mb-2">Eco Challenge</h3>
                    <p className="text-sm text-muted-foreground">Earn rewards for sustainable travel</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/marketplace">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="text-center p-6">
                    <i className="fas fa-shopping-bag text-4xl text-purple-600 mb-3"></i>
                    <h3 className="font-semibold mb-2">Artisan Marketplace</h3>
                    <p className="text-sm text-muted-foreground">Authentic tribal handicrafts</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/ar-preview">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="text-center p-6">
                    <i className="fas fa-vr-cardboard text-4xl text-blue-600 mb-3"></i>
                    <h3 className="font-semibold mb-2">AR/VR Preview</h3>
                    <p className="text-sm text-muted-foreground">Virtual destination experiences</p>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/attractions">
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardContent className="text-center p-6">
                    <i className="fas fa-mountain text-4xl text-orange-600 mb-3"></i>
                    <h3 className="font-semibold mb-2">Attractions</h3>
                    <p className="text-sm text-muted-foreground">Explore all destinations</p>
                  </CardContent>
                </Card>
              </Link>
            </div>

            {/* Interactive Map */}
            <Card>
              <CardHeader>
                <CardTitle>Explore Destinations</CardTitle>
                <CardDescription>Interactive map with real-time information</CardDescription>
              </CardHeader>
              <CardContent>
                <TourismMap />
              </CardContent>
            </Card>
          </div>
        </section>

        <StatsSection />
      </div>
      <Footer />
      <FloatingChatbot />
    </div>
  );
}