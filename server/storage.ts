import { users, walkers, bookings, reviews, trainingTips, type User, type Walker, type Booking, type Review, type TrainingTip, type InsertUser, type InsertWalker, type InsertBooking, type InsertReview, type InsertTrainingTip, type WalkerWithUser, type BookingWithDetails } from "@shared/schema";

export interface IStorage {
  // Users
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Walkers
  getWalker(id: number): Promise<Walker | undefined>;
  getWalkerWithUser(id: number): Promise<WalkerWithUser | undefined>;
  getWalkersByArea(area: string): Promise<WalkerWithUser[]>;
  getAllWalkers(): Promise<WalkerWithUser[]>;
  createWalker(walker: InsertWalker): Promise<Walker>;
  updateWalkerAvailability(id: number, isAvailable: boolean): Promise<void>;
  
  // Bookings
  getBooking(id: number): Promise<Booking | undefined>;
  getBookingWithDetails(id: number): Promise<BookingWithDetails | undefined>;
  getBookingsByUser(userId: number): Promise<BookingWithDetails[]>;
  getBookingsByWalker(walkerId: number): Promise<BookingWithDetails[]>;
  createBooking(booking: InsertBooking): Promise<Booking>;
  updateBookingStatus(id: number, status: string): Promise<void>;
  
  // Reviews
  getReview(id: number): Promise<Review | undefined>;
  getReviewsByWalker(walkerId: number): Promise<Review[]>;
  createReview(review: InsertReview): Promise<Review>;
  
  // Training Tips
  getTrainingTip(id: number): Promise<TrainingTip | undefined>;
  getAllTrainingTips(): Promise<TrainingTip[]>;
  getTrainingTipsByCategory(category: string): Promise<TrainingTip[]>;
  createTrainingTip(tip: InsertTrainingTip): Promise<TrainingTip>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private walkers: Map<number, Walker>;
  private bookings: Map<number, Booking>;
  private reviews: Map<number, Review>;
  private trainingTips: Map<number, TrainingTip>;
  private currentUserId: number;
  private currentWalkerId: number;
  private currentBookingId: number;
  private currentReviewId: number;
  private currentTipId: number;

  constructor() {
    this.users = new Map();
    this.walkers = new Map();
    this.bookings = new Map();
    this.reviews = new Map();
    this.trainingTips = new Map();
    this.currentUserId = 1;
    this.currentWalkerId = 1;
    this.currentBookingId = 1;
    this.currentReviewId = 1;
    this.currentTipId = 1;
    
    // Initialize with mock data
    this.initializeMockData();
  }

  private initializeMockData() {
    // Create mock users and walkers
    const mockUsers = [
      { username: "sarah_walker", password: "password", email: "sarah@example.com", fullName: "Sarah Johnson", phone: "(555) 123-4567", address: "123 Park Ave, New York, NY", profileImage: "https://images.unsplash.com/photo-1494790108755-2616b612b1c0?w=150", isWalker: true },
      { username: "mike_chen", password: "password", email: "mike@example.com", fullName: "Mike Chen", phone: "(555) 234-5678", address: "456 Oak St, New York, NY", profileImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150", isWalker: true },
      { username: "emma_wilson", password: "password", email: "emma@example.com", fullName: "Emma Wilson", phone: "(555) 345-6789", address: "789 Elm St, New York, NY", profileImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150", isWalker: true },
      { username: "alex_rodriguez", password: "password", email: "alex@example.com", fullName: "Alex Rodriguez", phone: "(555) 456-7890", address: "321 Maple Ave, New York, NY", profileImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150", isWalker: true },
      { username: "lisa_thompson", password: "password", email: "lisa@example.com", fullName: "Lisa Thompson", phone: "(555) 567-8901", address: "654 Pine St, New York, NY", profileImage: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150", isWalker: true },
      { username: "david_park", password: "password", email: "david@example.com", fullName: "David Park", phone: "(555) 678-9012", address: "987 Cedar Ave, New York, NY", profileImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150", isWalker: true },
    ];

    mockUsers.forEach(userData => {
      const user: User = {
        id: this.currentUserId++,
        ...userData,
        createdAt: new Date(),
      };
      this.users.set(user.id, user);
    });

    // Create mock walkers
    const mockWalkers = [
      { userId: 1, bio: "Experienced with all dog sizes. Available weekdays and weekends. CPR certified.", experience: "5+ years", hourlyRate: "25.00", rating: "4.90", totalReviews: 127, isAvailable: true, specialties: ["Large breeds", "Puppy training"], serviceArea: "Manhattan", verified: true, insuranceNumber: "INS001" },
      { userId: 2, bio: "Dog trainer and walker. Specializes in high-energy breeds. 5+ years experience.", experience: "5+ years", hourlyRate: "30.00", rating: "4.80", totalReviews: 89, isAvailable: false, specialties: ["High-energy breeds", "Training"], serviceArea: "Manhattan", verified: true, insuranceNumber: "INS002" },
      { userId: 3, bio: "Veterinary student with flexible schedule. Great with anxious and senior dogs.", experience: "3 years", hourlyRate: "22.00", rating: "4.70", totalReviews: 203, isAvailable: true, specialties: ["Senior dogs", "Anxious dogs"], serviceArea: "Manhattan", verified: true, insuranceNumber: "INS003" },
      { userId: 4, bio: "College student and part-time walker. Great energy for active dogs. Weekends available.", experience: "2 years", hourlyRate: "20.00", rating: "4.60", totalReviews: 78, isAvailable: true, specialties: ["Active dogs", "Weekend walks"], serviceArea: "Manhattan", verified: true, insuranceNumber: "INS004" },
      { userId: 5, bio: "Dog behaviorist and walker. Excellent with rescue dogs. Provides detailed walk reports.", experience: "7+ years", hourlyRate: "35.00", rating: "4.90", totalReviews: 156, isAvailable: true, specialties: ["Rescue dogs", "Behavior training"], serviceArea: "Manhattan", verified: true, insuranceNumber: "INS005" },
      { userId: 6, bio: "Former veterinary assistant. Great with large breeds and anxious dogs. Flexible scheduling.", experience: "4 years", hourlyRate: "28.00", rating: "4.70", totalReviews: 203, isAvailable: true, specialties: ["Large breeds", "Anxious dogs"], serviceArea: "Manhattan", verified: true, insuranceNumber: "INS006" },
    ];

    mockWalkers.forEach(walkerData => {
      const walker: Walker = {
        id: this.currentWalkerId++,
        ...walkerData,
      };
      this.walkers.set(walker.id, walker);
    });

    // Create mock training tips
    const mockTips = [
      { title: "Positive Reinforcement Basics", content: "Learn how to use treats, praise, and timing to effectively train your dog using positive reinforcement methods.", excerpt: "Learn how to use treats, praise, and timing to effectively train your dog using positive reinforcement methods.", category: "Training", readTime: 5, imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400", authorId: 1 },
      { title: "Leash Training Made Easy", content: "Step-by-step guide to teach your dog to walk politely on a leash without pulling or getting distracted.", excerpt: "Step-by-step guide to teach your dog to walk politely on a leash without pulling or getting distracted.", category: "Walking", readTime: 7, imageUrl: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=400", authorId: 2 },
      { title: "Socializing Your Puppy", content: "Essential tips for safely introducing your puppy to new people, dogs, and environments during critical development periods.", excerpt: "Essential tips for safely introducing your puppy to new people, dogs, and environments during critical development periods.", category: "Socialization", readTime: 4, imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400", authorId: 1 },
      { title: "Basic Obedience Commands", content: "Master the fundamental commands every dog should know: sit, stay, come, and down.", excerpt: "Master the fundamental commands every dog should know: sit, stay, come, and down.", category: "Training", readTime: 6, imageUrl: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=400", authorId: 3 },
    ];

    mockTips.forEach(tipData => {
      const tip: TrainingTip = {
        id: this.currentTipId++,
        ...tipData,
        createdAt: new Date(),
      };
      this.trainingTips.set(tip.id, tip);
    });
  }

  // User methods
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const user: User = {
      id: this.currentUserId++,
      ...insertUser,
      createdAt: new Date(),
    };
    this.users.set(user.id, user);
    return user;
  }

  // Walker methods
  async getWalker(id: number): Promise<Walker | undefined> {
    return this.walkers.get(id);
  }

  async getWalkerWithUser(id: number): Promise<WalkerWithUser | undefined> {
    const walker = this.walkers.get(id);
    if (!walker) return undefined;
    
    const user = this.users.get(walker.userId);
    if (!user) return undefined;
    
    return { ...walker, user };
  }

  async getWalkersByArea(area: string): Promise<WalkerWithUser[]> {
    const walkersInArea = Array.from(this.walkers.values()).filter(walker => 
      walker.serviceArea?.toLowerCase().includes(area.toLowerCase())
    );
    
    const walkersWithUsers: WalkerWithUser[] = [];
    for (const walker of walkersInArea) {
      const user = this.users.get(walker.userId);
      if (user) {
        walkersWithUsers.push({ ...walker, user });
      }
    }
    
    return walkersWithUsers;
  }

  async getAllWalkers(): Promise<WalkerWithUser[]> {
    const walkersWithUsers: WalkerWithUser[] = [];
    for (const walker of this.walkers.values()) {
      const user = this.users.get(walker.userId);
      if (user) {
        walkersWithUsers.push({ ...walker, user });
      }
    }
    return walkersWithUsers;
  }

  async createWalker(insertWalker: InsertWalker): Promise<Walker> {
    const walker: Walker = {
      id: this.currentWalkerId++,
      ...insertWalker,
    };
    this.walkers.set(walker.id, walker);
    return walker;
  }

  async updateWalkerAvailability(id: number, isAvailable: boolean): Promise<void> {
    const walker = this.walkers.get(id);
    if (walker) {
      walker.isAvailable = isAvailable;
      this.walkers.set(id, walker);
    }
  }

  // Booking methods
  async getBooking(id: number): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async getBookingWithDetails(id: number): Promise<BookingWithDetails | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;
    
    const walkerWithUser = await this.getWalkerWithUser(booking.walkerId);
    const user = this.users.get(booking.userId);
    
    if (!walkerWithUser || !user) return undefined;
    
    return {
      ...booking,
      walker: walkerWithUser,
      user,
    };
  }

  async getBookingsByUser(userId: number): Promise<BookingWithDetails[]> {
    const userBookings = Array.from(this.bookings.values()).filter(booking => booking.userId === userId);
    const bookingsWithDetails: BookingWithDetails[] = [];
    
    for (const booking of userBookings) {
      const details = await this.getBookingWithDetails(booking.id);
      if (details) {
        bookingsWithDetails.push(details);
      }
    }
    
    return bookingsWithDetails;
  }

  async getBookingsByWalker(walkerId: number): Promise<BookingWithDetails[]> {
    const walkerBookings = Array.from(this.bookings.values()).filter(booking => booking.walkerId === walkerId);
    const bookingsWithDetails: BookingWithDetails[] = [];
    
    for (const booking of walkerBookings) {
      const details = await this.getBookingWithDetails(booking.id);
      if (details) {
        bookingsWithDetails.push(details);
      }
    }
    
    return bookingsWithDetails;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const booking: Booking = {
      id: this.currentBookingId++,
      ...insertBooking,
      createdAt: new Date(),
    };
    this.bookings.set(booking.id, booking);
    return booking;
  }

  async updateBookingStatus(id: number, status: string): Promise<void> {
    const booking = this.bookings.get(id);
    if (booking) {
      booking.status = status;
      this.bookings.set(id, booking);
    }
  }

  // Review methods
  async getReview(id: number): Promise<Review | undefined> {
    return this.reviews.get(id);
  }

  async getReviewsByWalker(walkerId: number): Promise<Review[]> {
    const walkerBookings = Array.from(this.bookings.values()).filter(booking => booking.walkerId === walkerId);
    const walkerBookingIds = walkerBookings.map(booking => booking.id);
    
    return Array.from(this.reviews.values()).filter(review => walkerBookingIds.includes(review.bookingId));
  }

  async createReview(insertReview: InsertReview): Promise<Review> {
    const review: Review = {
      id: this.currentReviewId++,
      ...insertReview,
      createdAt: new Date(),
    };
    this.reviews.set(review.id, review);
    return review;
  }

  // Training Tips methods
  async getTrainingTip(id: number): Promise<TrainingTip | undefined> {
    return this.trainingTips.get(id);
  }

  async getAllTrainingTips(): Promise<TrainingTip[]> {
    return Array.from(this.trainingTips.values());
  }

  async getTrainingTipsByCategory(category: string): Promise<TrainingTip[]> {
    return Array.from(this.trainingTips.values()).filter(tip => 
      tip.category.toLowerCase() === category.toLowerCase()
    );
  }

  async createTrainingTip(insertTip: InsertTrainingTip): Promise<TrainingTip> {
    const tip: TrainingTip = {
      id: this.currentTipId++,
      ...insertTip,
      createdAt: new Date(),
    };
    this.trainingTips.set(tip.id, tip);
    return tip;
  }
}

export const storage = new MemStorage();
