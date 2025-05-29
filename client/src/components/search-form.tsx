import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPin, Calendar, Search } from "lucide-react";

interface SearchFormProps {
  onSearch: (location: string, date: string) => void;
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(location, date);
  };

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-xl">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <Label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="location"
                type="text"
                placeholder="Enter your address"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          
          <div>
            <Label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
              Date
            </Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                id="date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="pl-10 text-gray-900 [&::-webkit-datetime-edit]:text-gray-900 [&::-webkit-calendar-picker-indicator]:text-gray-900"
              />
            </div>
          </div>
          
          <div className="flex items-end sm:col-span-2 lg:col-span-1">
            <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-white font-medium touch-manipulation">
              <Search className="w-4 h-4 mr-2" />
              <span className="hidden sm:inline">Search Walkers</span>
              <span className="sm:hidden">Search</span>
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
