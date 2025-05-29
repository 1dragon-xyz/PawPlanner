import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/header";
import Footer from "@/components/footer";
import SearchForm from "@/components/search-form";
import WalkerCard from "@/components/walker-card";
import ScheduleSection from "@/components/schedule-section";
import TrainingTips from "@/components/training-tips";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock } from "lucide-react";
import type { WalkerWithUser } from "@shared/schema";

export default function Home() {
  const [searchFilters, setSearchFilters] = useState({
    location: "",
    date: "",
  });

  const { data: walkers = [], isLoading } = useQuery<WalkerWithUser[]>({
    queryKey: ["/api/walkers"],
  });

  const handleSearch = (location: string, date: string) => {
    setSearchFilters({ location, date });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/30"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1601758228041-f3b2795255f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')"
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
              Find trusted dog walkers near you
            </h1>
            <p className="text-xl mb-8 text-white drop-shadow-md">
              Professional, insured dog walkers ready to give your furry friend the exercise and attention they deserve.
            </p>
            
            <SearchForm onSearch={handleSearch} />
          </div>
        </div>
      </section>

      {/* Dog Walkers Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Dog walkers near you</h2>
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <span className="sm:hidden">Filter</span>
              <span className="hidden sm:inline">Filters</span>
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-xl shadow-md p-4 sm:p-6 animate-pulse">
                <div className="w-full h-40 sm:h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-20 bg-gray-200 rounded mb-4"></div>
                <div className="h-10 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {walkers.map((walker) => (
              <WalkerCard key={walker.id} walker={walker} />
            ))}
          </div>
        )}
      </section>

      <ScheduleSection />
      <TrainingTips />
      <Footer />
    </div>
  );
}
