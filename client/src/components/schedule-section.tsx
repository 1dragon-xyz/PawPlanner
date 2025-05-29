import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, CalendarPlus } from "lucide-react";

const timeSlots = [
  { id: 1, day: "Today", time: "2:00 PM", available: true, spots: "Available" },
  { id: 2, day: "Today", time: "5:30 PM", available: true, spots: "Available" },
  { id: 3, day: "Tomorrow", time: "9:00 AM", available: true, spots: "Available" },
  { id: 4, day: "Tomorrow", time: "6:00 PM", available: true, spots: "Few left" },
];

export default function ScheduleSection() {
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);

  const handleSlotSelect = (slotId: number) => {
    setSelectedSlot(slotId);
  };

  return (
    <section className="bg-white py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-semibold text-gray-900 mb-2 flex items-center">
                  <Calendar className="w-6 h-6 mr-2" />
                  Schedule a Walk
                </CardTitle>
                <p className="text-gray-600">Book a walk for today or plan ahead</p>
              </div>
              <div className="bg-blue-600 text-white p-3 rounded-xl">
                <CalendarPlus className="w-6 h-6" />
              </div>
            </div>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              {timeSlots.map((slot) => (
                <button
                  key={slot.id}
                  onClick={() => handleSlotSelect(slot.id)}
                  className={`p-4 rounded-xl text-center transition-all duration-200 border-2 ${
                    selectedSlot === slot.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 bg-gray-50 hover:bg-blue-50 hover:border-blue-300"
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
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="outline" 
                className="flex-1"
                disabled={!selectedSlot}
              >
                View Full Schedule
              </Button>
              <Button 
                className="flex-1"
                disabled={!selectedSlot}
              >
                {selectedSlot ? `Book ${timeSlots.find(s => s.id === selectedSlot)?.time} Slot` : "Select a Time Slot"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
