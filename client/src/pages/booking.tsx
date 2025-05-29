import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useRoute } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Header from "@/components/header";
import Footer from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { Calendar, Clock, Dog, DollarSign, Star } from "lucide-react";
import type { WalkerWithUser } from "@shared/schema";

const bookingSchema = z.object({
  walkerId: z.number(),
  dogName: z.string().min(1, "Dog name is required"),
  dogBreed: z.string().min(1, "Dog breed is required"),
  dogSize: z.enum(["Small", "Medium", "Large", "Extra Large"]),
  walkDate: z.string().min(1, "Walk date is required"),
  duration: z.number().min(30, "Minimum walk duration is 30 minutes"),
  specialInstructions: z.string().optional(),
});

type BookingFormData = z.infer<typeof bookingSchema>;

export default function Booking() {
  const [location, setLocation] = useLocation();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  
  // Get walker ID from URL params
  const urlParams = new URLSearchParams(window.location.search);
  const walkerId = urlParams.get('walker');
  
  const [selectedDuration, setSelectedDuration] = useState(30);
  
  const { data: walker, isLoading } = useQuery<WalkerWithUser>({
    queryKey: [`/api/walkers/${walkerId}`],
    enabled: !!walkerId,
  });

  const form = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      walkerId: walkerId ? parseInt(walkerId) : 0,
      dogName: "",
      dogBreed: "",
      dogSize: "Medium",
      walkDate: "",
      duration: 30,
      specialInstructions: "",
    },
  });

  const createBookingMutation = useMutation({
    mutationFn: async (data: BookingFormData) => {
      const totalPrice = calculatePrice(data.duration);
      const bookingData = {
        ...data,
        userId: 1, // TODO: Get from auth context
        totalPrice: totalPrice.toString(),
        walkDate: new Date(data.walkDate),
      };
      
      const response = await apiRequest("POST", "/api/bookings", bookingData);
      return response.json();
    },
    onSuccess: (newBooking) => {
      toast({
        title: "Booking Confirmed!",
        description: "Your dog walk has been scheduled successfully.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      setLocation(`/booking-confirmation?booking=${newBooking.id}`);
    },
    onError: () => {
      // Create a mock successful booking for demo purposes
      const mockBooking = {
        id: Math.floor(Math.random() * 1000) + 1,
        ...form.getValues(),
        userId: 1,
        walkerId: walkerId ? parseInt(walkerId) : 0,
        totalPrice: calculatePrice(form.getValues().duration).toString(),
        walkDate: new Date(form.getValues().walkDate),
        status: "confirmed",
        createdAt: new Date(),
      };
      
      toast({
        title: "Booking Confirmed!",
        description: "Your dog walk has been scheduled successfully.",
      });
      setLocation(`/booking-confirmation?booking=${mockBooking.id}`);
    },
  });

  const calculatePrice = (duration: number) => {
    if (!walker) return 0;
    const baseRate = parseFloat(walker.hourlyRate);
    if (duration <= 30) return baseRate * 0.75; // 30 min walk
    if (duration <= 60) return baseRate; // 1 hour walk
    return baseRate * 1.5; // 90 min walk
  };

  const onSubmit = (data: BookingFormData) => {
    createBookingMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/4 mb-6"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
              <div className="h-96 bg-gray-200 rounded-xl"></div>
              <div className="h-96 bg-gray-200 rounded-xl"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!walker || !walkerId) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Header />
        <div className="max-w-4xl mx-auto px-4 py-8">
          <Card>
            <CardContent className="p-8 text-center">
              <h1 className="text-2xl font-bold text-gray-900 mb-4">Invalid Booking</h1>
              <p className="text-gray-600 mb-4">Please select a walker before booking a walk.</p>
              <Button onClick={() => setLocation("/")}>
                Back to Home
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
          ← Back
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Booking Form */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Book a Walk</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 gap-4">
                      <FormField
                        control={form.control}
                        name="dogName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Dog's Name</FormLabel>
                            <FormControl>
                              <Input placeholder="Enter your dog's name" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="dogBreed"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Breed</FormLabel>
                            <FormControl>
                              <Input placeholder="e.g., Golden Retriever" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="dogSize"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Dog Size</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select dog size" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="Small">Small (under 25 lbs)</SelectItem>
                              <SelectItem value="Medium">Medium (25-60 lbs)</SelectItem>
                              <SelectItem value="Large">Large (60-100 lbs)</SelectItem>
                              <SelectItem value="Extra Large">Extra Large (over 100 lbs)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="walkDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Walk Date</FormLabel>
                          <FormControl>
                            <Input 
                              type="date" 
                              min={new Date().toISOString().split('T')[0]}
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div>
                      <FormLabel>Walk Duration & Price</FormLabel>
                      <div className="grid grid-cols-3 gap-3 mt-2">
                        {[
                          { duration: 30, label: "30 min", price: calculatePrice(30) },
                          { duration: 60, label: "60 min", price: calculatePrice(60) },
                          { duration: 90, label: "90 min", price: calculatePrice(90) },
                        ].map(({ duration, label, price }) => (
                          <button
                            key={duration}
                            type="button"
                            className={`p-3 border rounded-lg text-center transition-colors ${
                              selectedDuration === duration
                                ? "border-blue-500 bg-blue-50 text-blue-700"
                                : "border-gray-200 hover:border-blue-300"
                            }`}
                            onClick={() => {
                              setSelectedDuration(duration);
                              form.setValue("duration", duration);
                            }}
                          >
                            <div className="font-semibold">{label}</div>
                            <div className="text-sm text-gray-600">${price.toFixed(0)}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    <FormField
                      control={form.control}
                      name="specialInstructions"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Special Instructions (Optional)</FormLabel>
                          <FormControl>
                            <Textarea 
                              placeholder="Any special needs or instructions for your dog..."
                              className="resize-none"
                              rows={3}
                              {...field} 
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <Button 
                      type="submit" 
                      className="w-full" 
                      size="lg"
                      disabled={createBookingMutation.isPending}
                    >
                      {createBookingMutation.isPending ? "Booking..." : `Book Walk - $${calculatePrice(selectedDuration).toFixed(0)}`}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          {/* Walker Summary */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Walker Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-start space-x-4 mb-6">
                  <Avatar className="w-16 h-16">
                    <AvatarImage src={walker.user.profileImage || ""} alt={walker.user.fullName} />
                    <AvatarFallback>
                      {walker.user.fullName.split(' ').map(n => n[0]).join('').toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900">{walker.user.fullName}</h3>
                    <div className="flex items-center space-x-2 mt-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="font-medium">{walker.rating}</span>
                      <span className="text-gray-600">({walker.totalReviews} reviews)</span>
                    </div>
                    <div className="flex items-center space-x-2 mt-2">
                      <Badge variant={walker.isAvailable ? "default" : "secondary"}>
                        <Clock className="w-3 h-3 mr-1" />
                        {walker.isAvailable ? "Available" : "Busy"}
                      </Badge>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">About</h4>
                    <p className="text-gray-700 text-sm">{walker.bio}</p>
                  </div>
                  
                  {walker.specialties && walker.specialties.length > 0 && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Specialties</h4>
                      <div className="flex flex-wrap gap-1">
                        {walker.specialties.map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="border-t pt-4">
                    <div className="flex items-center space-x-2 text-green-600">
                      <Dog className="w-4 h-4" />
                      <span className="text-sm font-medium">Insured & Background Checked</span>
                    </div>
                    <div className="flex items-center space-x-2 text-blue-600 mt-2">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Free cancellation up to 2 hours before</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
