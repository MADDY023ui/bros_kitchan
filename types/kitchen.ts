export type ThemeMode = "dark" | "light";

export type MenuCategory = "all" | "rice" | "noodles";

export interface PublicMenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, "all">;
  samplePrice: number;
  tagline: string;
  description: string;
  image: string;
  spiceLevel: "Mild" | "Medium" | "Bold";
  prepTag: string;
}

export interface BillingProduct {
  id: string;
  name: string;
  fixedPrice: number;
  quantity: number;
  entryLog: number[];
  updatedAt: string;
}

export interface DailyProductSale {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
}

export interface DailySalesRecord {
  date: string; // YYYY-MM-DD
  label?: string;
  isDemoData: boolean;
  items: DailyProductSale[];
  grandQuantity: number;
  grandTotal: number;
}

export interface AdminDemoAccount {
  id: "admin-1" | "admin-2";
  name: string;
  role: string;
  initials: string;
  emailHint: string;
}
