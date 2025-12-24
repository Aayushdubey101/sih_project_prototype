import { useState, useEffect } from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function EcoChallenge() {
  const [userProfile, setUserProfile] = useState({
    ecoScore: 420,
    level: 8,
    rank: 23,
    completedChallenges: 15,
    carbonSaved: 180
  });

  const [activeChallenges, setActiveChallenges] = useState([
    {
      id: "water-conservation",
      title: "Waterfall Conservation Challenge",
      description: "Visit waterfalls responsibly and document conservation efforts",
      points: 50,
      progress: 60,
      deadline: "7 days left",
      difficulty: "Medium",
      category: "Conservation"
    },
    {
      id: "tribal-support",
      title: "Support Local Artisans",
      description: "Purchase authentic tribal crafts from verified artisans",
      points: 75,
      progress: 80,
      deadline: "3 days left",
      difficulty: "Easy",
      category: "Community"
    },
    {
      id: "plastic-free",
      title: "Plastic-Free Tourism",
      description: "Complete a 3-day trip without single-use plastics",
      points: 100,
      progress: 25,
      deadline: "12 days left",
      difficulty: "Hard",
      category: "Sustainability"
    }
  ]);

  const leaderboard = [
    { rank: 1, name: "Priya Sharma", score: 1250, badge: "Eco Warrior" },
    { rank: 2, name: "Rahul Kumar", score: 1180, badge: "Nature Guardian" },
    { rank: 3, name: "Maya Patel", score: 1050, badge: "Green Explorer" },
    { rank: 23, name: "You", score: 420, badge: "Eco Explorer", isUser: true }
  ];

  const achievements = [
    { name: "First Steps", icon: "fas fa-seedling", unlocked: true },
    { name: "Waterfall Protector", icon: "fas fa-water", unlocked: true },
    { name: "Tribal Friend", icon: "fas fa-handshake", unlocked: true },
    { name: "Carbon Neutral", icon: "fas fa-leaf", unlocked: false },
    { name: "Eco Influencer", icon: "fas fa-megaphone", unlocked: false },
    { name: "Planet Savior", icon: "fas fa-globe", unlocked: false }
  ];

  const ecoTips = [
    "Use refillable water bottles at tourist sites",
    "Choose eco-certified accommodations",
    "Support local guides and communities",
    "Practice Leave No Trace principles",
    "Use public transport when possible"
  ];

  const joinChallenge = (challengeId: string) => {
    console.log("Joining challenge:", challengeId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="pt-20 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4" data-testid="eco-challenge-title">
              🌱 Eco Challenge
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Make your travel sustainable and earn rewards for protecting Jharkhand's environment
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* User Profile */}
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle>Your Eco Profile</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="w-20 h-20 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-2xl font-bold text-white">{userProfile.level}</span>
                  </div>
                  <h3 className="font-semibold">Level {userProfile.level} Eco Explorer</h3>
                  <p className="text-muted-foreground">Rank #{userProfile.rank} globally</p>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Eco Score</span>
                    <span className="font-semibold">{userProfile.ecoScore}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Challenges Completed</span>
                    <span className="font-semibold">{userProfile.completedChallenges}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Carbon Saved (kg)</span>
                    <span className="font-semibold text-green-600">{userProfile.carbonSaved}</span>
                  </div>
                </div>

                <Button className="w-full" data-testid="share-profile-btn">
                  <i className="fas fa-share-alt mr-2"></i>
                  Share Profile
                </Button>
              </CardContent>
            </Card>

            {/* Active Challenges */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Active Challenges</CardTitle>
                <CardDescription>Complete challenges to earn eco points and badges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {activeChallenges.map((challenge) => (
                    <div key={challenge.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{challenge.title}</h4>
                            <Badge variant={challenge.difficulty === 'Easy' ? 'secondary' : challenge.difficulty === 'Medium' ? 'default' : 'destructive'}>
                              {challenge.difficulty}
                            </Badge>
                            <Badge variant="outline">{challenge.category}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{challenge.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-primary font-medium">+{challenge.points} points</span>
                            <span className="text-muted-foreground">{challenge.deadline}</span>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{challenge.progress}%</span>
                        </div>
                        <Progress value={challenge.progress} className="h-2" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Leaderboard */}
            <Card>
              <CardHeader>
                <CardTitle>Global Leaderboard</CardTitle>
                <CardDescription>Top eco-conscious travelers</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {leaderboard.map((user) => (
                    <div 
                      key={user.rank} 
                      className={`flex items-center justify-between p-3 rounded-lg ${
                        user.isUser ? 'bg-primary/10 border border-primary/20' : 'bg-muted/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                          user.rank === 1 ? 'bg-yellow-500 text-white' :
                          user.rank === 2 ? 'bg-gray-400 text-white' :
                          user.rank === 3 ? 'bg-amber-600 text-white' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {user.rank}
                        </span>
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">{user.badge}</p>
                        </div>
                      </div>
                      <span className="font-semibold">{user.score}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
                <CardDescription>Unlock badges by completing eco-challenges</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {achievements.map((achievement, index) => (
                    <div 
                      key={index}
                      className={`text-center p-4 rounded-lg border ${
                        achievement.unlocked 
                          ? 'bg-primary/5 border-primary/20' 
                          : 'bg-muted/30 border-muted opacity-60'
                      }`}
                    >
                      <i className={`${achievement.icon} text-2xl mb-2 ${
                        achievement.unlocked ? 'text-primary' : 'text-muted-foreground'
                      }`}></i>
                      <p className="text-sm font-medium">{achievement.name}</p>
                      {achievement.unlocked && (
                        <Badge variant="secondary" className="mt-1">Unlocked</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Eco Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Eco Travel Tips</CardTitle>
              <CardDescription>Small actions, big impact</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ecoTips.map((tip, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                    <i className="fas fa-lightbulb text-yellow-500 mt-1"></i>
                    <p className="text-sm">{tip}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <Footer />
    </div>
  );
}