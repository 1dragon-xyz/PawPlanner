import { useLocation } from "wouter";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock } from "lucide-react";
import type { WalkerWithUser } from "@shared/schema";

interface WalkerCardProps {
  walker: WalkerWithUser;
}

export default function WalkerCard({ walker }: WalkerCardProps) {
  const [, setLocation] = useLocation();

  const handleBookNow = () => {
    setLocation(`/booking?walker=${walker.id}`);
  };

  const handleViewProfile = () => {
    setLocation(`/walker/${walker.id}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border border-gray-100 overflow-hidden touch-manipulation">
      {/* Profile Image */}
      <div className="relative h-40 sm:h-48 bg-gradient-to-br from-blue-100 to-green-100">
        <img 
          src={`https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80`}
          alt="Dog walker with happy dog"
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4">
          <Badge variant={walker.isAvailable ? "default" : "secondary"}>
            <Clock className="w-3 h-3 mr-1" />
            {walker.isAvailable ? "Available" : "Busy"}
          </Badge>
        </div>
      </div>
      
      <div className="p-4 sm:p-6">
        <div className="flex items-start space-x-3 sm:space-x-4 mb-4">
          <Avatar className="w-14 h-14 flex-shrink-0">
            <AvatarImage 
              src={walker.user.profileImage || ""} 
              alt={walker.user.fullName}
              className="object-cover"
            />
            <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
              {walker.user.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-gray-900 cursor-pointer hover:text-blue-600 transition-colors" onClick={handleViewProfile}>
              {walker.user.fullName}
            </h3>
            <div className="flex items-center space-x-2 mb-2">
              <div className="flex items-center">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm font-medium">{walker.rating}</span>
                <span className="ml-1 text-xs text-gray-500">({walker.totalReviews} reviews)</span>
              </div>
            </div>
            <div className="flex items-center text-sm text-gray-600">
              <MapPin className="w-3 h-3 mr-1" />
              <span>{walker.serviceArea}</span>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-gray-700 mb-4 line-clamp-3">
          {walker.bio}
        </p>
        
        {walker.specialties && walker.specialties.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-4">
            {walker.specialties.slice(0, 2).map((specialty, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {specialty}
              </Badge>
            ))}
            {walker.specialties.length > 2 && (
              <Badge variant="outline" className="text-xs">
                +{walker.specialties.length - 2} more
              </Badge>
            )}
          </div>
        )}
        
        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-bold text-blue-600">
            ${walker.hourlyRate}/walk
          </div>
          <div className="text-sm text-gray-600">
            {walker.experience}
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            className="flex-1 touch-manipulation"
            onClick={handleViewProfile}
          >
            View Profile
          </Button>
          <Button 
            size="sm" 
            className="flex-1 touch-manipulation"
            disabled={!walker.isAvailable}
            onClick={handleBookNow}
          >
            {walker.isAvailable ? "Book Now" : "Unavailable"}
          </Button>
        </div>
      </div>
    </div>
  );
}
