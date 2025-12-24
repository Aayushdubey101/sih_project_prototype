import { useState, useRef } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function ARPreview() {
  const [isARActive, setIsARActive] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState<any>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const destinations = [
    {
      id: "hundru-falls",
      name: "Hundru Falls",
      description: "Experience the 98m cascade in immersive AR",
      arFeatures: ["360° View", "Audio Guide", "Weather Info", "Best Photo Spots"],
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
      category: "Waterfall"
    },
    {
      id: "netarhat",
      name: "Netarhat Hill Station",
      description: "Virtual sunrise/sunset experience",
      arFeatures: ["Time-lapse Views", "Virtual Trekking", "Flora/Fauna Info", "Climate Data"],
      image: "https://images.unsplash.com/photo-1519904981063-b0cf448d479e",
      category: "Hill Station"
    },
    {
      id: "tribal-village",
      name: "Tribal Cultural Village",
      description: "Immersive cultural experience",
      arFeatures: ["Traditional Dance AR", "Craft Making Demo", "Language Translation", "Historical Timeline"],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      category: "Culture"
    },
    {
      id: "wildlife-sanctuary",
      name: "Palamau Wildlife Sanctuary",
      description: "Virtual wildlife safari experience",
      arFeatures: ["Animal Tracking", "Species Information", "Conservation Stories", "Virtual Safari"],
      image: "https://images.unsplash.com/photo-1549366021-9f761d040a94",
      category: "Wildlife"
    }
  ];

  const startARExperience = async (destination: any) => {
    setSelectedDestination(destination);
    setIsARActive(true);
    
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("AR camera access denied:", err);
      // Fallback to demo mode
    }
  };

  const stopARExperience = () => {
    setIsARActive(false);
    setSelectedDestination(null);
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isARActive ? (
            <>
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="ar-preview-title">
                  🥽 AR/VR Site Preview
                </h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Experience Jharkhand's destinations before you visit with immersive AR and VR technology
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
                {destinations.map((destination) => (
                  <Card key={destination.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{destination.name}</CardTitle>
                        <Badge variant="outline">{destination.category}</Badge>
                      </div>
                      <CardDescription>{destination.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div 
                        className="h-48 bg-cover bg-center rounded-lg mb-4"
                        style={{ backgroundImage: `url(${destination.image})` }}
                      ></div>
                      
                      <div className="space-y-3">
                        <div>
                          <h4 className="font-medium mb-2">AR Features:</h4>
                          <div className="flex flex-wrap gap-1">
                            {destination.arFeatures.map((feature, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button 
                            onClick={() => startARExperience(destination)}
                            className="flex-1"
                            data-testid={`ar-btn-${destination.id}`}
                          >
                            <i className="fas fa-camera mr-2"></i>
                            Start AR
                          </Button>
                          <Button 
                            variant="outline" 
                            className="flex-1"
                            data-testid={`vr-btn-${destination.id}`}
                          >
                            <i className="fas fa-vr-cardboard mr-2"></i>
                            VR Mode
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>How AR Preview Works</CardTitle>
                  <CardDescription>Experience destinations like never before</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="text-center">
                      <i className="fas fa-mobile-alt text-3xl text-primary mb-3"></i>
                      <h4 className="font-semibold mb-2">Point Your Camera</h4>
                      <p className="text-sm text-muted-foreground">Use your device camera to activate AR mode</p>
                    </div>
                    <div className="text-center">
                      <i className="fas fa-eye text-3xl text-primary mb-3"></i>
                      <h4 className="font-semibold mb-2">Explore Virtually</h4>
                      <p className="text-sm text-muted-foreground">360° views, interactive hotspots, and audio guides</p>
                    </div>
                    <div className="text-center">
                      <i className="fas fa-bookmark text-3xl text-primary mb-3"></i>
                      <h4 className="font-semibold mb-2">Plan Your Visit</h4>
                      <p className="text-sm text-muted-foreground">Save favorites and get personalized recommendations</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            /* AR Experience View */
            <div className="fixed inset-0 bg-black z-50">
              <div className="relative h-full">
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                  data-testid="ar-camera-feed"
                />
                
                {/* AR Overlays */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute top-4 left-4 right-4">
                    <div className="bg-black/70 text-white p-3 rounded-lg backdrop-blur">
                      <h3 className="font-bold">{selectedDestination?.name}</h3>
                      <p className="text-sm text-gray-300">{selectedDestination?.description}</p>
                    </div>
                  </div>
                  
                  {/* AR Hotspots */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <div className="animate-pulse">
                      <div className="w-12 h-12 bg-primary/80 rounded-full flex items-center justify-center">
                        <i className="fas fa-info text-white"></i>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute bottom-20 left-4 right-4">
                    <div className="bg-black/70 text-white p-4 rounded-lg backdrop-blur">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">AR Features Active:</span>
                        <Badge className="bg-green-500">Live</Badge>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        {selectedDestination?.arFeatures.map((feature: string, index: number) => (
                          <div key={index} className="flex items-center">
                            <i className="fas fa-check text-green-400 mr-2"></i>
                            {feature}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* AR Controls */}
                <div className="absolute bottom-4 left-4 right-4 pointer-events-auto">
                  <div className="flex justify-center space-x-4">
                    <Button variant="secondary" size="lg" data-testid="ar-capture-btn">
                      <i className="fas fa-camera mr-2"></i>
                      Capture
                    </Button>
                    <Button variant="secondary" size="lg" data-testid="ar-info-btn">
                      <i className="fas fa-info-circle mr-2"></i>
                      Details
                    </Button>
                    <Button 
                      variant="destructive" 
                      size="lg"
                      onClick={stopARExperience}
                      data-testid="ar-exit-btn"
                    >
                      <i className="fas fa-times mr-2"></i>
                      Exit AR
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {!isARActive && <Footer />}
    </div>
  );
}