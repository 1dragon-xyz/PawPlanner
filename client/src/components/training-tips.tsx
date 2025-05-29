import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen } from "lucide-react";
import type { TrainingTip } from "@shared/schema";

export default function TrainingTips() {
  const [, setLocation] = useLocation();
  const { data: tips = [], isLoading } = useQuery<TrainingTip[]>({
    queryKey: ["/api/training-tips"],
  });

  if (isLoading) {
    return (
      <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="h-8 bg-gray-200 rounded w-1/3 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md animate-pulse">
                <div className="w-full h-40 bg-gray-200 rounded-t-xl"></div>
                <div className="p-5">
                  <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                  <div className="h-3 bg-gray-200 rounded w-full mb-4"></div>
                  <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gradient-to-br from-blue-50 to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Latest tips to train your dog</h2>
          <p className="text-lg text-gray-600">Expert advice from professional dog trainers</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tips.slice(0, 4).map((tip) => (
            <Card 
              key={tip.id} 
              className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
              onClick={() => setLocation(`/tip/${tip.id}`)}
            >
              <div className="relative h-40 bg-gradient-to-br from-blue-100 to-green-100">
                <img 
                  src={tip.imageUrl || `https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop&auto=format`} 
                  alt={tip.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=300&fit=crop&auto=format`;
                  }}
                />
                <div className="absolute top-3 left-3">
                  <Badge variant="secondary" className="bg-white/90 text-gray-700">
                    {tip.category}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Badge variant="outline" className="bg-white/90 text-gray-600 text-xs">
                    {tip.readTime} min read
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-5">
                <h3 className="font-semibold text-lg text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {tip.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                  {tip.excerpt}
                </p>
                <div className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center group">
                  Read more 
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button 
            onClick={() => setLocation("/tips")}
            className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 font-medium"
          >
            View All Training Tips
          </Button>
        </div>
      </div>
    </section>
  );
}
