import { useQuery } from "@tanstack/react-query";
import { useParams } from "wouter";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen, Clock, ArrowLeft } from "lucide-react";
import type { TrainingTip } from "@shared/schema";

export default function TipDetail() {
  const { id } = useParams();
  const { data: tips = [], isLoading } = useQuery<TrainingTip[]>({
    queryKey: ["/api/training-tips"],
  });

  const tip = tips.find(t => t.id === parseInt(id || "0"));

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="h-64 bg-gray-200 rounded mb-6"></div>
            <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="h-4 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!tip) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Button variant="outline" className="mb-6" onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Card>
            <CardContent className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Tip not found</h3>
              <p className="text-gray-600">The training tip you're looking for doesn't exist.</p>
            </CardContent>
          </Card>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button variant="outline" className="mb-6" onClick={() => window.history.back()}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <article className="bg-white rounded-xl shadow-md overflow-hidden">
          {/* Hero Image */}
          <div className="h-64 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
            <img 
              src={tip.imageUrl || "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&h=400&fit=crop"} 
              alt={tip.title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement!.innerHTML = `
                  <div class="flex items-center justify-center h-full">
                    <BookOpen class="w-16 h-16 text-blue-400" />
                  </div>
                `;
              }}
            />
          </div>

          <div className="p-8">
            {/* Metadata */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge variant="secondary" className="bg-blue-100 text-blue-600">
                <BookOpen className="w-3 h-3 mr-1" />
                {tip.category}
              </Badge>
              <Badge variant="outline" className="text-gray-500">
                <Clock className="w-3 h-3 mr-1" />
                {tip.readTime} min read
              </Badge>
              <span className="text-sm text-gray-500">
                {tip.createdAt ? new Date(tip.createdAt).toLocaleDateString() : "Recently published"}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {tip.title}
            </h1>

            {/* Excerpt */}
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              {tip.excerpt}
            </p>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {tip.content}
              </div>
            </div>

            {/* Author info (if available) */}
            {tip.authorId && (
              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <BookOpen className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">Dog Training Expert</p>
                    <p className="text-sm text-gray-500">Professional dog trainer with 10+ years of experience</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </article>
      </div>
      
      <Footer />
    </div>
  );
}