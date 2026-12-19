export type SceneType =
  | "mountain"
  | "beach"
  | "city"
  | "desert"
  | "forest"
  | "snow"
  | "island";

export interface ScenePalette {
  from: string;
  via: string;
  to: string;
  accent: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: "International" | "Domestic";
  category: string;
  tagline: string;
  description: string;
  longDescription: string;
  highlights: string[];
  bestTime: string;
  startingPrice: number;
  rating: number;
  reviews: number;
  popular: boolean;
  scene: SceneType;
  palette: ScenePalette;
}

export interface TourPackage {
  id: string;
  slug: string;
  title: string;
  destinationId: string;
  destinationName: string;
  country: string;
  region: "International" | "Domestic";
  durationDays: number;
  durationNights: number;
  price: number;
  oldPrice: number;
  rating: number;
  reviews: number;
  category: string;
  groupSize: string;
  inclusions: string[];
  description: string;
  featured: boolean;
  availability: "Available" | "Limited" | "Sold Out";
  scene: SceneType;
  palette: ScenePalette;
}

export type LeadStatus = "New" | "Contacted" | "Follow-up" | "Converted" | "Lost";

export type BookingType = "Flight" | "Tour" | "Hotel" | "Visa";

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export type PaymentStatus = "Paid" | "Partial" | "Unpaid";

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  passportNumber: string;
  passportExpiry: string;
  nationality: string;
  avatarColor: string;
  status: "Active" | "Inactive";
  tags: string[];
  createdAt: string;
  notes: { id: string; text: string; date: string; author: string }[];
}

export interface Booking {
  id: string;
  ref: string;
  type: BookingType;
  customerId: string;
  customerName: string;
  title: string;
  destination: string;
  date: string;
  travelers: number;
  amount: number;
  paid: number;
  status: BookingStatus;
  payment: PaymentStatus;
  assignedTo: string;
  createdAt: string;
  notes: string;
}

export interface Inquiry {
  id: string;
  ref: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  subject: string;
  message: string;
  source: string;
  status: LeadStatus;
  assignedTo: string;
  createdAt: string;
  followUpDate: string;
  notes: { id: string; text: string; date: string; author: string }[];
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  department: string;
  email: string;
  phone: string;
  avatarColor: string;
  status: "Active" | "Inactive";
  leads: number;
}

export interface Transaction {
  id: string;
  ref: string;
  bookingRef: string;
  customerName: string;
  date: string;
  amount: number;
  method: "bKash" | "Nagad" | "Bank Transfer" | "Cash" | "Card";
  type: "Payment" | "Refund";
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  trip: string;
  avatarColor: string;
}
