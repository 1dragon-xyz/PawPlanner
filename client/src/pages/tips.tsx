import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useEffect } from "react";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import type { TrainingTip } from "@shared/schema";

export default function Tips() {
  const [, setLocation] = useLocation();
  const { data: tips = [], isLoading } = useQuery<TrainingTip[]>({
    queryKey: ["/api/training-tips"],
  });

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/4"></div>
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-6">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button variant="outline" className="mb-6" onClick={() => window.history.back()}>
          ← Back
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Dog Training Tips</h1>
          <p className="text-gray-600">
            Expert advice and tips to help you train your dog and build a stronger bond together.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {tips.map((tip) => (
            <Card 
              key={tip.id} 
              className="hover:shadow-lg transition-shadow duration-300 cursor-pointer group overflow-hidden"
              onClick={() => setLocation(`/tip/${tip.id}`)}
            >
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-green-100">
                <img 
                  src={tip.imageUrl || `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop&auto=format`} 
                  alt={tip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop&auto=format`;
                  }}
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-gray-700">
                    <BookOpen className="w-3 h-3 mr-1" />
                    {tip.category}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge variant="outline" className="bg-white/90 text-gray-600">
                    <Clock className="w-3 h-3 mr-1" />
                    {tip.readTime} min read
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {tip.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {tip.excerpt}
                </p>

                <div className="text-blue-600 hover:text-blue-700 font-medium flex items-center group">
                  Read more
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {tips.length === 0 && (
          <Card>
            <CardContent className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No tips available</h3>
              <p className="text-gray-600">Check back later for helpful dog training tips!</p>
            </CardContent>
          </Card>
        )}
      </div>
      
      <Footer />
    </div>
  );
}