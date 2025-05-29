import { pgTable, text, serial, integer, boolean, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  phone: text("phone"),
  address: text("address"),
  profileImage: text("profile_image"),
  isWalker: boolean("is_walker").default(false),
  createdAt: timestamp("created_at").defaultNow(),
});

export const walkers = pgTable("walkers", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  bio: text("bio").notNull(),
  experience: text("experience"),
  hourlyRate: decimal("hourly_rate", { precision: 10, scale: 2 }).notNull(),
  rating: decimal("rating", { precision: 3, scale: 2 }).default("0.00"),
  totalReviews: integer("total_reviews").default(0),
  isAvailable: boolean("is_available").default(true),
  specialties: text("specialties").array(),
  serviceArea: text("service_area"),
  verified: boolean("verified").default(false),
  insuranceNumber: text("insurance_number"),
});

export const bookings = pgTable("bookings", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").references(() => users.id).notNull(),
  walkerId: integer("walker_id").references(() => walkers.id).notNull(),
  dogName: text("dog_name").notNull(),
  dogBreed: text("dog_breed"),
  dogSize: text("dog_size"),
  walkDate: timestamp("walk_date").notNull(),
  duration: integer("duration").notNull(), // minutes
  totalPrice: decimal("total_price", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"), // pending, confirmed, completed, cancelled
  specialInstructions: text("special_instructions"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const reviews = pgTable("reviews", {
  id: serial("id").primaryKey(),
  bookingId: integer("booking_id").references(() => bookings.id).notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const trainingTips = pgTable("training_tips", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  excerpt: text("excerpt").notNull(),
  category: text("category").notNull(),
  readTime: integer("read_time").notNull(), // minutes
  imageUrl: text("image_url"),
  authorId: integer("author_id").references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  createdAt: true,
});

export const insertWalkerSchema = createInsertSchema(walkers).omit({
  id: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
});

export const insertReviewSchema = createInsertSchema(reviews).omit({
  id: true,
  createdAt: true,
});

export const insertTrainingTipSchema = createInsertSchema(trainingTips).omit({
  id: true,
  createdAt: true,
});

export type User = typeof users.$inferSelect;
export type Walker = typeof walkers.$inferSelect;
export type Booking = typeof bookings.$inferSelect;
export type Review = typeof reviews.$inferSelect;
export type TrainingTip = typeof trainingTips.$inferSelect;

export type InsertUser = z.infer<typeof insertUserSchema>;
export type InsertWalker = z.infer<typeof insertWalkerSchema>;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type InsertTrainingTip = z.infer<typeof insertTrainingTipSchema>;

export type WalkerWithUser = Walker & {
  user: User;
};

export type BookingWithDetails = Booking & {
  walker: WalkerWithUser;
  user: User;
};
