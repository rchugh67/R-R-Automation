// Lead/Enquiry Types
export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: Date;
  notes?: string;
}

// Product/Spare Part Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number | null; // null means "Request Price"
  category: string;
  machineType: string;
  image: string;
  inStock: boolean;
  sku: string;
}

// Service Types
export interface Service {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  icon: string;
  features: string[];
  slug: string;
}

// Testimonial Types
export interface Testimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

// Cart Types
export interface CartItem {
  product: Product;
  quantity: number;
}

// Contact Form Types
export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}