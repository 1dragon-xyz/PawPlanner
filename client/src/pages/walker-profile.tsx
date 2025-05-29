import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, MapPin, Clock, Shield, Award, Phone, Mail } from "lucide-react";
import type { WalkerWithUser, Review } from "@shared/schema";

export default function WalkerProfile() {
  const { id } = useParams();
  
  const { data: walker, isLoading } = useQuery<WalkerWithUser>({
    queryKey: [`/api/walkers/${id}`],
  });

  const { data: reviews = [] } = useQuery<Review[]>({
    queryKey: [`/api/reviews/walker/${id}`],
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="h-64 bg-gray-200 rounded-xl mb-6"></div>
                <div className="h-40 bg-gray-200 rounded-xl"></div>
              </div>
              <div className="h-96 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!walker) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Walker Not Found</h1>
              <p className="text-gray-600">The walker you're looking for doesn't exist or has been removed.</p>
              <Button className="mt-4" onClick={() => window.history.back()}>
                Go Back
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Button variant="outline" className="mb-6" onClick={() => window.history.back()}>
          ← Back to Walkers
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-8">
                <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6 mb-6">
                  <Avatar className="w-24 h-24 flex-shrink-0 mx-auto sm:mx-0">
                    <AvatarImage 
                      src={walker.user.profileImage || ""} 
                      alt={walker.user.fullName}
                      className="object-cover"
                    />
                    <AvatarFallback className="text-2xl bg-blue-100 text-blue-600 font-semibold">
                      {walker.user.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 text-center sm:text-left w-full">
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 mb-2">
                      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 break-words">{walker.user.fullName}</h1>
                      {walker.verified && (
                        <Badge variant="secondary" className="bg-green-100 text-green-800 self-center sm:self-auto">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 mb-3">
                      <div className="flex items-center justify-center sm:justify-start">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="ml-1 font-semibold">{walker.rating}</span>
                        <span className="ml-1 text-gray-600">({walker.totalReviews} reviews)</span>
                      </div>
                      
                      <div className="flex items-center justify-center sm:justify-start text-gray-600">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span className="break-words">{walker.serviceArea}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 mb-4">
                      <Badge variant={walker.isAvailable ? "default" : "secondary"}>
                        <Clock className="w-3 h-3 mr-1" />
                        {walker.isAvailable ? "Available" : "Busy"}
                      </Badge>
                      <Badge variant="outline">
                        {walker.experience}
                      </Badge>
                    </div>
                    
                    <div className="text-2xl font-bold text-blue-600">
                      ${walker.hourlyRate}/walk
                    </div>
                  </div>
                </div>
                
                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-3">About</h3>
                  <p className="text-gray-700 leading-relaxed">{walker.bio}</p>
                </div>
                
                {walker.specialties && walker.specialties.length > 0 && (
                  <div className="border-t pt-6 mt-6">
                    <h3 className="text-lg font-semibold mb-3">Specialties</h3>
                    <div className="flex flex-wrap gap-2">
                      {walker.specialties.map((specialty, index) => (
                        <Badge key={index} variant="outline">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
            
            {/* Reviews */}
            {reviews.length > 0 && (
              <Card className="mt-8">
                <CardHeader>
                  <CardTitle>Reviews</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {reviews.slice(0, 3).map((review) => (
                    <div key={review.id} className="border-b pb-4 last:border-b-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "text-yellow-400 fill-current"
                                  : "text-gray-300"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-sm text-gray-600">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      {review.comment && (
                        <p className="text-gray-700">{review.comment}</p>
                      )}
                    </div>
                  ))}
                  
                  {reviews.length > 3 && (
                    <Button variant="outline" className="w-full">
                      View All Reviews ({reviews.length})
                    </Button>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
          
          {/* Booking Sidebar */}
          <div>
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Book a Walk</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600 mb-1">
                    ${walker.hourlyRate}
                  </div>
                  <div className="text-sm text-gray-600">per walk</div>
                </div>
                
                <Button 
                  className="w-full" 
                  size="lg"
                  disabled={!walker.isAvailable}
                  onClick={() => window.location.href = `/booking?walker=${walker.id}`}
                >
                  {walker.isAvailable ? "Book Now" : "Currently Unavailable"}
                </Button>
                
                <div className="text-center text-sm text-gray-600">
                  <p>Free cancellation up to 2 hours before</p>
                </div>
                
                <div className="border-t pt-4 space-y-3">
                  <h4 className="font-semibold text-gray-900">Contact</h4>
                  {walker.user.phone && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Phone className="w-4 h-4 mr-2" />
                      {walker.user.phone}
                    </div>
                  )}
                  <div className="flex items-center text-sm text-gray-600">
                    <Mail className="w-4 h-4 mr-2" />
                    {walker.user.email}
                  </div>
                </div>
                
                {walker.verified && (
                  <div className="border-t pt-4">
                    <div className="flex items-center space-x-2 text-sm">
                      <Shield className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Background checked & insured</span>
                    </div>
                    {walker.insuranceNumber && (
                      <div className="text-xs text-gray-500 mt-1">
                        Insurance: {walker.insuranceNumber}
                      </div>
                    )}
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
