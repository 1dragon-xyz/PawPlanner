import type { WalkerWithUser, TrainingTip } from "@shared/schema";

export const mockWalkers: WalkerWithUser[] = [
  {
    id: 1,
    userId: 1,
    bio: "Experienced with all dog sizes. Available weekdays and weekends. CPR certified.",
    experience: "5+ years",
    hourlyRate: "25.00",
    rating: "4.90",
    totalReviews: 127,
    isAvailable: true,
    specialties: ["Large breeds", "Puppy training"],
    serviceArea: "Manhattan",
    verified: true,
    insuranceNumber: "INS001",
    user: {
      id: 1,
      username: "sarah_walker",
      password: "password",
      email: "sarah@example.com",
      fullName: "Sarah Johnson",
      phone: "(555) 123-4567",
      address: "123 Park Ave, New York, NY",
      profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=150",
      isWalker: true,
      createdAt: new Date(),
    },
  },
  // Add more mock walkers as needed...
];

export const mockTrainingTips: TrainingTip[] = [
  {
    id: 1,
    title: "Positive Reinforcement Basics",
    content: "Learn how to use treats, praise, and timing to effectively train your dog using positive reinforcement methods.",
    excerpt: "Learn how to use treats, praise, and timing to effectively train your dog using positive reinforcement methods.",
    category: "Training",
    readTime: 5,
    imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400",
    authorId: 1,
    createdAt: new Date(),
  },
  // Add more mock tips as needed...
];
