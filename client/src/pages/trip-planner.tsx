import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function TripPlanner() {
  const [preferences, setPreferences] = useState({
    budget: "medium",
    duration: "3",
    interests: [] as string[],
    travelers: "2"
  });
  
  const [itinerary, setItinerary] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const interestOptions = [
    "Waterfalls", "Wildlife", "Culture", "Adventure", "Photography", 
    "Spiritual", "Tribal Arts", "Eco-tourism", "Hill Stations"
  ];

  const toggleInterest = (interest: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const generateItinerary = async () => {
    setIsGenerating(true);
    // Simulate AI processing
    setTimeout(() => {
      setItinerary({
        title: "Personalized Jharkhand Adventure",
        days: [
          {
            day: 1,
            title: "Ranchi & Surroundings",
            activities: [
              "Visit Hundru Falls",
              "Tribal Cultural Museum",
              "Local artisan workshop visit"
            ]
          },
          {
            day: 2, 
            title: "Natural Wonders",
            activities: [
              "Dassam Falls photography",
              "Netarhat hill station",
              "Eco-challenge activities"
            ]
          },
          {
            day: 3,
            title: "Spiritual & Cultural",
            activities: [
              "Jonha Falls meditation",
              "Parasnath Hills pilgrimage",
              "Traditional craft shopping"
            ]
          }
        ],
        ecoScore: 85,
        totalCost: "₹15,000-20,000"
      });
      setIsGenerating(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="trip-planner-title">
              🤖 AI Trip Planner
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get personalized itineraries powered by AI, tailored to your interests and budget
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Preferences Form */}
            <Card>
              <CardHeader>
                <CardTitle>Trip Preferences</CardTitle>
                <CardDescription>Tell us about your ideal Jharkhand experience</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Budget Range</label>
                  <select 
                    className="w-full p-2 border rounded-lg bg-background"
                    value={preferences.budget}
                    onChange={(e) => setPreferences(prev => ({...prev, budget: e.target.value}))}
                    data-testid="budget-select"
                  >
                    <option value="budget">Budget (₹5,000-10,000)</option>
                    <option value="medium">Medium (₹10,000-25,000)</option>
                    <option value="luxury">Luxury (₹25,000+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Duration (Days)</label>
                  <Input
                    type="number"
                    min="1"
                    max="14"
                    value={preferences.duration}
                    onChange={(e) => setPreferences(prev => ({...prev, duration: e.target.value}))}
                    data-testid="duration-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Number of Travelers</label>
                  <Input
                    type="number"
                    min="1"
                    max="20"
                    value={preferences.travelers}
                    onChange={(e) => setPreferences(prev => ({...prev, travelers: e.target.value}))}
                    data-testid="travelers-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Interests</label>
                  <div className="grid grid-cols-2 gap-2">
                    {interestOptions.map((interest) => (
                      <Badge
                        key={interest}
                        variant={preferences.interests.includes(interest) ? "default" : "outline"}
                        className="cursor-pointer justify-center py-2"
                        onClick={() => toggleInterest(interest)}
                        data-testid={`interest-${interest.toLowerCase().replace(/\s+/g, '-')}`}
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Button 
                  onClick={generateItinerary}
                  disabled={isGenerating}
                  className="w-full"
                  data-testid="generate-itinerary-btn"
                >
                  {isGenerating ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Generating Your Perfect Trip...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-magic mr-2"></i>
                      Generate AI Itinerary
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Generated Itinerary */}
            <Card>
              <CardHeader>
                <CardTitle>Your Personalized Itinerary</CardTitle>
                <CardDescription>
                  {itinerary ? "AI-generated based on your preferences" : "Complete the form to generate your itinerary"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {itinerary ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{itinerary.title}</h3>
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        Eco Score: {itinerary.ecoScore}/100
                      </Badge>
                    </div>
                    
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <p className="font-medium">Estimated Cost: {itinerary.totalCost}</p>
                    </div>

                    <div className="space-y-4">
                      {itinerary.days.map((day: { day: number; title: string; activities: string[] }) => (
                        <div key={day.day} className="border rounded-lg p-4">
                          <h4 className="font-semibold mb-2">Day {day.day}: {day.title}</h4>
                          <ul className="space-y-1">
                            {day.activities.map((activity: string, index: number) => (
                              <li key={index} className="flex items-center text-sm">
                                <i className="fas fa-check text-primary mr-2"></i>
                                {activity}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4">
                      <Button variant="outline" className="flex-1" data-testid="customize-btn">
                        <i className="fas fa-edit mr-2"></i>
                        Customize
                      </Button>
                      <Button className="flex-1" data-testid="book-trip-btn">
                        <i className="fas fa-calendar-check mr-2"></i>
                        Book Trip
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-muted-foreground py-12">
                    <i className="fas fa-robot text-6xl mb-4"></i>
                    <p>AI is ready to create your perfect Jharkhand adventure!</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}