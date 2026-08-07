export interface Address {
  id: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: Address[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "dealer" | "admin";
}

export interface Dealer {
  id: string;
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
}
