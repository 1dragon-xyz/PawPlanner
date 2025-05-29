import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, Clock, CalendarPlus, MapPin } from "lucide-react";

const timeSlots = [
  { id: 1, day: "Today", time: "2:00 PM", available: true, spots: "Available" },
  { id: 2, day: "Today", time: "5:30 PM", available: true, spots: "Available" },
  { id: 3, day: "Tomorrow", time: "9:00 AM", available: true, spots: "Available" },
  { id: 4, day: "Tomorrow", time: "6:00 PM", available: true, spots: "Few left" },
];

export default function ScheduleSection() {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedLocation, setSelectedLocation] = useState<string>("");
  const [, setLocation] = useLocation();

  const handleSlotSelect = (slotId: number) => {
    setSelectedSlot(slotId);
  };

  const handleQuickBooking = () => {
    if (selectedSlot && selectedDate && selectedLocation) {
      // Find available walkers and proceed to booking
      setLocation(`/?location=${encodeURIComponent(selectedLocation)}&date=${selectedDate}`);
    }
  };

  const handleScheduleSetup = () => {
    // Open detailed schedule interface
    setLocation('/');
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-semibold text-gray-900 mb-2 flex items-center">
                  <Calendar className="w-6 h-6 mr-2" />
                  Schedule a Walk
                </CardTitle>
                <p className="text-gray-600">Book a walk for today or plan ahead with flexible scheduling</p>
              </div>
              <div className="bg-blue-600 text-white p-3 rounded-xl">
                <CalendarPlus className="w-6 h-6" />
              </div>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6 sm:space-y-8">
            {/* Quick Booking Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Booking</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div>
                  <Label htmlFor="schedule-date">Date</Label>
                  <Input
                    id="schedule-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="schedule-location">Location</Label>
                  <div className="relative mt-1">
                    <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                    <Input
                      id="schedule-location"
                      type="text"
                      placeholder="Enter your area"
                      value={selectedLocation}
                      onChange={(e) => setSelectedLocation(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div>
                  <Label>Time Preference</Label>
                  <Select>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="morning">Morning (8AM-12PM)</SelectItem>
                      <SelectItem value="afternoon">Afternoon (12PM-5PM)</SelectItem>
                      <SelectItem value="evening">Evening (5PM-8PM)</SelectItem>
                      <SelectItem value="flexible">Flexible</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Available Time Slots */}
            <div>
              <h3 className="text-lg font-semibold mb-4">Popular Time Slots</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                {timeSlots.map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => handleSlotSelect(slot.id)}
                    className={`p-3 sm:p-4 rounded-xl text-center transition-all duration-200 border-2 touch-manipulation ${
                      selectedSlot === slot.id
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-gray-50 hover:bg-blue-50 hover:border-blue-300 active:bg-blue-100"
                    }`}
                  >
                    <div className="text-sm font-medium text-gray-600 mb-1">{slot.day}</div>
                    <div className="text-lg font-semibold text-gray-900 mb-2">{slot.time}</div>
                    <Badge 
                      variant={slot.spots === "Available" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      <Clock className="w-3 h-3 mr-1" />
                      {slot.spots}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="outline" 
                className="flex-1"
                onClick={handleScheduleSetup}
              >
                View All Available Times
              </Button>
              <Button 
                className="flex-1"
                disabled={!selectedDate || !selectedLocation}
                onClick={handleQuickBooking}
              >
                {selectedDate && selectedLocation 
                  ? `Find Walkers for ${selectedDate}` 
                  : "Enter Date & Location to Continue"
                }
              </Button>
            </div>

            {/* Schedule Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <h4 className="font-medium mb-2">Flexible Scheduling</h4>
                <p className="text-sm text-gray-600">Book one-time walks or set up recurring schedules</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-medium mb-2">Same-Day Booking</h4>
                <p className="text-sm text-gray-600">Book walks with as little as 2 hours notice</p>
              </div>
              <div className="text-center p-4">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <CalendarPlus className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-medium mb-2">Easy Changes</h4>
                <p className="text-sm text-gray-600">Modify or cancel bookings up to 2 hours before</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
