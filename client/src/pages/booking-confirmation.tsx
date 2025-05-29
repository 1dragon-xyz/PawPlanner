import { useLocation, useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Calendar, Clock, DollarSign, User, MapPin } from "lucide-react";
import type { BookingWithDetails } from "@shared/schema";

export default function BookingConfirmation() {
  const [location, setLocation] = useLocation();
  
  // Get booking ID from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const bookingId = urlParams.get('booking');

  const { data: fetchedBooking, isLoading } = useQuery<BookingWithDetails>({
    queryKey: [`/api/bookings/${bookingId}`],
    enabled: !!bookingId,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="h-96 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  // Create booking data from fetched data or fallback for demo
  const booking: BookingWithDetails = fetchedBooking || {
    id: parseInt(bookingId || "1"),
    walkerId: 1,
    dogName: "Buddy",
    dogBreed: "Golden Retriever",
    dogSize: "Large",
    walkDate: new Date(),
    duration: 60,
    totalPrice: "25.00",
    status: "confirmed",
    specialInstructions: "Please use the side gate entrance",
    userId: 1,
    createdAt: new Date(),
    walker: {
      id: 1,
      userId: 1,
      bio: "Experienced with all dog breeds and sizes. Love taking dogs on adventures!",
      hourlyRate: "25.00",
      serviceArea: "Manhattan",
      verified: true,
      user: {
        id: 1,
        fullName: "Sarah Johnson",
        profileImage: null,
        username: "sarah_walker",
        email: "sarah@example.com",
        password: "",
        phone: null,
        address: null,
        isWalker: true,
        createdAt: new Date()
      }
    },
    user: {
      id: 1,
      fullName: "John Smith",
      profileImage: null,
      username: "john_smith",
      email: "john@example.com",
      password: "",
      phone: null,
      address: null,
      isWalker: false,
      createdAt: new Date()
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Congratulations!</h1>
          <p className="text-xl text-gray-600">Your dog walk has been successfully booked</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Details */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="w-5 h-5" />
                <span>Booking Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-blue-50 rounded-lg">
                <span className="font-medium text-gray-700">Booking ID</span>
                <Badge variant="outline" className="font-mono">#{booking.id.toString().padStart(6, '0')}</Badge>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Walk Date</p>
                    <p className="text-gray-600">{new Date(booking.walkDate).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Duration</p>
                    <p className="text-gray-600">{booking.duration} minutes</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Dog Details</p>
                    <p className="text-gray-600">{booking.dogName} • {booking.dogBreed} • {booking.dogSize}</p>
                  </div>
                </div>
                
                {booking.specialInstructions && (
                  <div className="p-4 bg-amber-50 rounded-lg">
                    <p className="font-medium text-amber-800 mb-1">Special Instructions</p>
                    <p className="text-amber-700 text-sm">{booking.specialInstructions}</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Walker & Cost Details */}
          <div className="space-y-6">
            {/* Walker Info */}
            <Card>
              <CardHeader>
                <CardTitle>Your Walker</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center space-x-4">
                  <img 
                    src={booking.walker.user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(booking.walker.user.fullName)}&background=3b82f6&color=ffffff`}
                    alt={booking.walker.user.fullName}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg">{booking.walker.user.fullName}</h3>
                    <div className="flex items-center space-x-2 text-gray-600">
                      <MapPin className="w-4 h-4" />
                      <span>{booking.walker.serviceArea}</span>
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{booking.walker.bio}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Cost Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <DollarSign className="w-5 h-5" />
                  <span>Cost Breakdown</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Walk Duration ({booking.duration} min)</span>
                    <span>${booking.totalPrice}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service Fee</span>
                    <span>$0.00</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-semibold">Total Cost</span>
                      <span className="text-2xl font-bold text-green-600">${booking.totalPrice}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => setLocation("/")}
          >
            Back to Home
          </Button>
          <Button 
            size="lg"
            onClick={() => setLocation(`/walker/${booking.walker.id}`)}
          >
            View Walker Profile
          </Button>
        </div>

        {/* Next Steps */}
        <Card className="mt-8">
          <CardContent className="p-6">
            <h3 className="font-semibold text-lg mb-4">What happens next?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
              <div className="p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">1</span>
                </div>
                <h4 className="font-medium mb-2">Confirmation</h4>
                <p className="text-sm text-gray-600">Your walker will receive the booking details and confirm availability</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">2</span>
                </div>
                <h4 className="font-medium mb-2">Walk Day</h4>
                <p className="text-sm text-gray-600">Your walker will arrive at the scheduled time and take great care of your dog</p>
              </div>
              <div className="p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-blue-600 font-bold">3</span>
                </div>
                <h4 className="font-medium mb-2">Updates</h4>
                <p className="text-sm text-gray-600">Receive photos and updates during the walk, plus a summary when complete</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Footer />
    </div>
  );
}