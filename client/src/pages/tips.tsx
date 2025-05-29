import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import type { TrainingTip } from "@shared/schema";

export default function Tips() {
  const { data: tips = [], isLoading } = useQuery<TrainingTip[]>({
    queryKey: ["/api/training-tips"],
  });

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

        <div className="grid grid-cols-1 gap-6">
          {tips.map((tip) => (
            <Card key={tip.id} className="hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary" className="bg-blue-100 text-blue-600">
                      <BookOpen className="w-3 h-3 mr-1" />
                      {tip.category}
                    </Badge>
                    <Badge variant="outline" className="text-gray-500">
                      <Clock className="w-3 h-3 mr-1" />
                      {tip.readTime} min read
                    </Badge>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {tip.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {tip.excerpt}
                </p>

                <Button variant="ghost" className="p-0 h-auto font-medium text-blue-600 hover:text-blue-700">
                  Read more
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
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