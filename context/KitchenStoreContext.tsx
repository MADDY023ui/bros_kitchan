"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import {
  buildInitialDemoSalesHistory,
  DEMO_ADMIN_ACCOUNTS,
  INITIAL_BILLING_PRODUCTS,
  INITIAL_PUBLIC_MENU,
} from "@/lib/mockData";
import type {
  AdminDemoAccount,
  BillingProduct,
  DailySalesRecord,
  PublicMenuItem,
} from "@/types/kitchen";

interface KitchenStoreContextValue {
  activeAdmin: AdminDemoAccount | null;
  loginDemoAdmin: (accountId: AdminDemoAccount["id"]) => void;
  logoutDemoAdmin: () => void;

  todayIso: string;
  currentYear: number;

  publicMenu: PublicMenuItem[];

  billingProducts: BillingProduct[];
  grandQuantity: number;
  grandTotal: number;
  addProduct: (name: string, fixedPrice: number) => { ok: boolean; error?: string };
  updateProductPrice: (id: string, newPrice: number) => { ok: boolean; error?: string };
  deleteProduct: (id: string) => void;
  incrementQuantityByOne: (id: string) => void;
  addManualQuantity: (id: string, qtyToAdd: number) => { ok: boolean; error?: string };
  resetProductQuantity: (id: string) => void;
  loadVegNoodlesExactDemo: () => void;
  resetBillingToDemoSeed: () => void;

  salesHistory: Record<string, DailySalesRecord>;
  saveCurrentBillingToDate: (dateIso: string) => void;
  getSalesByDate: (dateIso: string) => DailySalesRecord | null;
}

const KitchenStoreContext = createContext<KitchenStoreContextValue | null>(null);

const STORAGE_PRODUCTS_KEY = "bros_kitchen_billing_products_v1";
const STORAGE_HISTORY_KEY = "bros_kitchen_sales_history_v1";
const STORAGE_ADMIN_KEY = "bros_kitchen_demo_admin_v1";

function getLocalTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function noopSubscribe() {
  return () => {};
}

function getClientTodaySnapshot(): string {
  return getLocalTodayIso();
}

function getServerTodaySnapshot(): string {
  return "2026-12-07";
}

function getClientYearSnapshot(): number {
  return new Date().getFullYear();
}

function getServerYearSnapshot(): number {
  return 2026;
}

export function KitchenStoreProvider({ children }: { children: React.ReactNode }) {
  const todayIso = useSyncExternalStore(
    noopSubscribe,
    getClientTodaySnapshot,
    getServerTodaySnapshot
  );
  const currentYear = useSyncExternalStore(
    noopSubscribe,
    getClientYearSnapshot,
    getServerYearSnapshot
  );

  const [activeAdmin, setActiveAdmin] = useState<AdminDemoAccount | null>(null);
  const [billingProducts, setBillingProducts] = useState<BillingProduct[]>(
    INITIAL_BILLING_PRODUCTS
  );
  const [salesHistory, setSalesHistory] = useState<Record<string, DailySalesRecord>>(() =>
    buildInitialDemoSalesHistory("2026-12-07")
  );
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const localToday = getLocalTodayIso();
      const seededHistory = buildInitialDemoSalesHistory(localToday);

      try {
        const savedAdminId = window.localStorage.getItem(STORAGE_ADMIN_KEY);
        if (savedAdminId) {
          const found = DEMO_ADMIN_ACCOUNTS.find((a) => a.id === savedAdminId) ?? null;
          setActiveAdmin(found);
        }

        const savedProducts = window.localStorage.getItem(STORAGE_PRODUCTS_KEY);
        if (savedProducts) {
          const parsed = JSON.parse(savedProducts) as BillingProduct[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setBillingProducts(parsed);
          }
        }

        const savedHistory = window.localStorage.getItem(STORAGE_HISTORY_KEY);
        if (savedHistory) {
          const parsedHistory = JSON.parse(savedHistory) as Record<string, DailySalesRecord>;
          setSalesHistory({ ...seededHistory, ...parsedHistory });
        } else {
          setSalesHistory(seededHistory);
        }
      } catch {
        setSalesHistory(seededHistory);
      }

      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_PRODUCTS_KEY, JSON.stringify(billingProducts));
    } catch {
      // Ignore storage errors
    }
  }, [billingProducts, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(salesHistory));
    } catch {
      // Ignore storage errors
    }
  }, [salesHistory, hydrated]);

  const loginDemoAdmin = (accountId: AdminDemoAccount["id"]) => {
    const found = DEMO_ADMIN_ACCOUNTS.find((a) => a.id === accountId) ?? null;
    setActiveAdmin(found);
    try {
      if (found) {
        window.localStorage.setItem(STORAGE_ADMIN_KEY, found.id);
      }
    } catch {
      // Ignore
    }
  };

  const logoutDemoAdmin = () => {
    setActiveAdmin(null);
    try {
      window.localStorage.removeItem(STORAGE_ADMIN_KEY);
    } catch {
      // Ignore
    }
  };

  const grandQuantity = useMemo(
    () => billingProducts.reduce((sum, p) => sum + p.quantity, 0),
    [billingProducts]
  );

  const grandTotal = useMemo(
    () => billingProducts.reduce((sum, p) => sum + p.quantity * p.fixedPrice, 0),
    [billingProducts]
  );

  const addProduct = (name: string, fixedPrice: number) => {
    const trimmed = name.trim();
    if (!trimmed) {
      return { ok: false, error: "Product Name is mandatory." };
    }
    if (!Number.isFinite(fixedPrice) || fixedPrice <= 0) {
      return { ok: false, error: "Fixed Price must be a valid amount greater than ₹0." };
    }
    const duplicate = billingProducts.some(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (duplicate) {
      return { ok: false, error: `"${trimmed}" already exists in the billing list.` };
    }

    const id = `${trimmed.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`;
    const next: BillingProduct = {
      id,
      name: trimmed,
      fixedPrice: Math.round(fixedPrice),
      quantity: 0,
      entryLog: [],
      updatedAt: "Just now",
    };

    setBillingProducts((prev) => [next, ...prev]);
    return { ok: true };
  };

  const updateProductPrice = (id: string, newPrice: number) => {
    if (!Number.isFinite(newPrice) || newPrice <= 0) {
      return { ok: false, error: "Price must be greater than ₹0." };
    }
    const rounded = Math.round(newPrice);
    setBillingProducts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, fixedPrice: rounded, updatedAt: "Price edited" } : p
      )
    );
    return { ok: true };
  };

  const deleteProduct = (id: string) => {
    setBillingProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const incrementQuantityByOne = (id: string) => {
    setBillingProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: p.quantity + 1,
              entryLog: [...p.entryLog, 1],
              updatedAt: "+1 added",
            }
          : p
      )
    );
  };

  const addManualQuantity = (id: string, qtyToAdd: number) => {
    if (!Number.isInteger(qtyToAdd) || qtyToAdd <= 0) {
      return { ok: false, error: "Enter a whole quantity of 1 or more." };
    }
    setBillingProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: p.quantity + qtyToAdd,
              entryLog: [...p.entryLog, qtyToAdd],
              updatedAt: `+${qtyToAdd} accumulated`,
            }
          : p
      )
    );
    return { ok: true };
  };

  const resetProductQuantity = (id: string) => {
    setBillingProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, quantity: 0, entryLog: [], updatedAt: "Reset to 0" }
          : p
      )
    );
  };

  const loadVegNoodlesExactDemo = () => {
    setBillingProducts((prev) => {
      const hasVegNoodles = prev.some(
        (p) => p.name.toLowerCase() === "veg noodles"
      );
      if (hasVegNoodles) {
        return prev.map((p) =>
          p.name.toLowerCase() === "veg noodles"
            ? {
                ...p,
                fixedPrice: 60,
                quantity: 6,
                entryLog: [2, 4],
                updatedAt: "Example: 2 + 4 = 6 @ ₹60",
              }
            : p
        );
      }
      return [
        {
          id: "veg-noodles",
          name: "Veg Noodles",
          fixedPrice: 60,
          quantity: 6,
          entryLog: [2, 4],
          updatedAt: "Example: 2 + 4 = 6 @ ₹60",
        },
        ...prev,
      ];
    });
  };

  const resetBillingToDemoSeed = () => {
    setBillingProducts(INITIAL_BILLING_PRODUCTS);
  };

  const saveCurrentBillingToDate = (dateIso: string) => {
    const items = billingProducts
      .filter((p) => p.quantity > 0)
      .map((p) => ({
        productId: p.id,
        productName: p.name,
        quantity: p.quantity,
        unitPrice: p.fixedPrice,
        totalAmount: p.quantity * p.fixedPrice,
      }));

    const record: DailySalesRecord = {
      date: dateIso,
      label: dateIso === todayIso ? "Today (Saved Live Demo)" : "Saved Demo Snapshot",
      isDemoData: true,
      items,
      grandQuantity: items.reduce((sum, i) => sum + i.quantity, 0),
      grandTotal: items.reduce((sum, i) => sum + i.totalAmount, 0),
    };

    setSalesHistory((prev) => ({
      ...prev,
      [dateIso]: record,
    }));
  };

  const getSalesByDate = (dateIso: string): DailySalesRecord | null => {
    return salesHistory[dateIso] ?? null;
  };

  return (
    <KitchenStoreContext.Provider
      value={{
        activeAdmin,
        loginDemoAdmin,
        logoutDemoAdmin,
        todayIso,
        currentYear,
        publicMenu: INITIAL_PUBLIC_MENU,
        billingProducts,
        grandQuantity,
        grandTotal,
        addProduct,
        updateProductPrice,
        deleteProduct,
        incrementQuantityByOne,
        addManualQuantity,
        resetProductQuantity,
        loadVegNoodlesExactDemo,
        resetBillingToDemoSeed,
        salesHistory,
        saveCurrentBillingToDate,
        getSalesByDate,
      }}
    >
      {children}
    </KitchenStoreContext.Provider>
  );
}

export function useKitchenStore(): KitchenStoreContextValue {
  const ctx = useContext(KitchenStoreContext);
  if (!ctx) {
    throw new Error("useKitchenStore must be used within KitchenStoreProvider");
  }
  return ctx;
}
