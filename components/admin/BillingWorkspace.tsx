"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Edit3,
  PackagePlus,
  Plus,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { AnimatedCounter } from "@/components/MotionPrimitives";
import { useKitchenStore } from "@/context/KitchenStoreContext";
import type { BillingProduct } from "@/types/kitchen";

interface ProductRowCardProps {
  product: BillingProduct;
}

function ProductBillingCard({ product }: ProductRowCardProps) {
  const {
    updateProductPrice,
    deleteProduct,
    incrementQuantityByOne,
    addManualQuantity,
    resetProductQuantity,
  } = useKitchenStore();

  const [editingPrice, setEditingPrice] = useState(false);
  const [priceDraft, setPriceDraft] = useState(String(product.fixedPrice));
  const [manualQty, setManualQty] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const productTotal = product.quantity * product.fixedPrice;

  const handleSavePrice = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(priceDraft);
    const res = updateProductPrice(product.id, numeric);
    if (!res.ok) {
      setFeedback(res.error ?? "Invalid price");
      return;
    }
    setEditingPrice(false);
    setFeedback(`Price updated to ₹${Math.round(numeric)} — total recalculated!`);
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const handleManualAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = Number(manualQty);
    const res = addManualQuantity(product.id, qty);
    if (!res.ok) {
      setFeedback(res.error ?? "Invalid quantity");
      return;
    }
    setManualQty("");
    setFeedback(`+${qty} accumulated!`);
    window.setTimeout(() => setFeedback(null), 2200);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl ember-card p-5 flex flex-col justify-between gap-5 hover:border-[#FF5A1F]/40 transition-colors"
    >
      {/* Top Row: Name, Price & Actions */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-extrabold text-[var(--text-primary)]">
            {product.name}
          </h3>
          {!editingPrice ? (
            <div className="mt-1 flex items-center gap-2">
              <span className="text-xs text-[var(--text-muted)]">Fixed Price:</span>
              <span className="font-mono-num text-sm font-bold text-[#FF5A1F]">
                ₹{product.fixedPrice}
              </span>
              <button
                type="button"
                onClick={() => {
                  setPriceDraft(String(product.fixedPrice));
                  setEditingPrice(true);
                }}
                aria-label={`Edit fixed price for ${product.name}`}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-2 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors cursor-pointer"
              >
                <Edit3 className="h-3 w-3" />
                Edit Price
              </button>
            </div>
          ) : (
            <form onSubmit={handleSavePrice} className="mt-2 flex items-center gap-1.5">
              <span className="text-xs font-bold text-[var(--text-muted)]">₹</span>
              <input
                type="number"
                min={1}
                step={1}
                value={priceDraft}
                onChange={(e) => setPriceDraft(e.target.value)}
                aria-label={`New price for ${product.name}`}
                className="w-20 rounded-lg border border-[#FF5A1F] bg-[var(--bg-surface)] px-2.5 py-1 font-mono-num text-xs text-[var(--text-primary)] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Save price"
                className="rounded-lg bg-[#C7FF3D] p-1.5 text-[#090909] cursor-pointer"
              >
                <Check className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setEditingPrice(false)}
                aria-label="Cancel price edit"
                className="rounded-lg border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* Delete Button */}
        {!confirmDelete ? (
          <button
            type="button"
            onClick={() => setConfirmDelete(true)}
            aria-label={`Delete ${product.name}`}
            className="rounded-xl border border-[var(--border-subtle)] p-2 text-[var(--text-muted)] hover:border-red-500/50 hover:text-red-400 transition-colors cursor-pointer"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        ) : (
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => deleteProduct(product.id)}
              className="rounded-lg bg-red-500 px-2.5 py-1 text-[10px] font-bold uppercase text-white cursor-pointer"
            >
              Delete
            </button>
            <button
              type="button"
              onClick={() => setConfirmDelete(false)}
              className="rounded-lg border border-[var(--border-subtle)] px-2 py-1 text-[10px] font-bold uppercase text-[var(--text-secondary)] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Middle Row: Separate Product Quantity & Product Total Amount */}
      <div className="grid grid-cols-2 gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Product Quantity
          </span>
          <span className="font-mono-num text-2xl font-extrabold text-[var(--text-primary)]">
            {product.quantity}
          </span>
        </div>
        <div className="text-right">
          <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Product Amount
          </span>
          <span className="font-mono-num text-2xl font-extrabold text-[#C7FF3D]">
            ₹{productTotal.toLocaleString("en-IN")}
          </span>
        </div>
        <div className="col-span-2 pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
          <span className="font-mono-num">
            {product.quantity} × ₹{product.fixedPrice} = ₹{productTotal.toLocaleString("en-IN")}
          </span>
          {product.quantity > 0 && (
            <button
              type="button"
              onClick={() => resetProductQuantity(product.id)}
              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] hover:text-[#FF5A1F] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Entry Accumulation Log */}
      {product.entryLog.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
          <span className="font-bold uppercase tracking-wider text-[var(--text-muted)] mr-1">
            Entries:
          </span>
          {product.entryLog.slice(-6).map((qty, i) => (
            <span
              key={`${product.id}-entry-${i}`}
              className="rounded-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono-num text-[var(--text-secondary)]"
            >
              +{qty}
            </span>
          ))}
        </div>
      )}

      {/* Bottom Controls: +1 Button & Manual Quantity Accumulation */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => incrementQuantityByOne(product.id)}
          className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#FF5A1F] px-4 py-2.5 font-mono-num text-sm font-extrabold text-white hover:bg-[#C7FF3D] hover:text-[#090909] transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="h-4 w-4" />1
        </button>

        <form onSubmit={handleManualAdd} className="flex flex-1 items-center gap-1.5">
          <input
            type="number"
            min={1}
            step={1}
            value={manualQty}
            onChange={(e) => setManualQty(e.target.value)}
            placeholder="Manual qty"
            aria-label={`Enter manual quantity to add for ${product.name}`}
            className="w-full min-w-0 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 font-mono-num text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF5A1F] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-primary)] hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors shrink-0 cursor-pointer"
          >
            Add
          </button>
        </form>
      </div>

      {feedback && (
        <p className="text-[11px] font-semibold text-[#C7FF3D]">{feedback}</p>
      )}
    </motion.div>
  );
}

export function BillingWorkspace() {
  const {
    billingProducts,
    grandQuantity,
    grandTotal,
    todayIso,
    addProduct,
    loadVegNoodlesExactDemo,
    resetBillingToDemoSeed,
    saveCurrentBillingToDate,
  } = useKitchenStore();

  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [formSuccess, setFormSuccess] = useState<string | null>(null);
  const [snapshotSaved, setSnapshotSaved] = useState(false);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const res = addProduct(newName, Number(newPrice));
    if (!res.ok) {
      setFormError(res.error ?? "Please enter valid product details.");
      setFormSuccess(null);
      return;
    }
    setFormError(null);
    setFormSuccess(`Added "${newName.trim()}" at ₹${Math.round(Number(newPrice))}`);
    setNewName("");
    setNewPrice("");
    window.setTimeout(() => setFormSuccess(null), 2600);
  };

  const handleSaveSnapshot = () => {
    saveCurrentBillingToDate(todayIso);
    setSnapshotSaved(true);
    window.setTimeout(() => setSnapshotSaved(false), 2600);
  };

  return (
    <div className="space-y-8">
      {/* Grand Summary Banner */}
      <div className="rounded-3xl ember-card p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-[#FF5A1F]/30">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] uppercase text-[#C7FF3D]">
            <Sparkles className="h-3.5 w-3.5" />
            LIVE BILLING &amp; PRODUCT TRACKING (FRONTEND DEMO)
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--text-primary)]">
            All Products Combined Summary
          </h2>
          <p className="text-xs text-[var(--text-secondary)]">
            Every product tracks its own quantity and money separately. Repeated entries accumulate automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 sm:gap-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-3.5 min-w-[140px]">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Grand Quantity
            </span>
            <AnimatedCounter
              value={grandQuantity}
              suffix=" items"
              className="text-2xl font-extrabold text-[var(--text-primary)]"
            />
          </div>

          <div className="rounded-2xl border border-[#FF5A1F]/40 bg-[#FF5A1F]/12 px-5 py-3.5 min-w-[160px]">
            <span className="block text-[10px] font-bold uppercase tracking-wider text-[#FF5A1F]">
              Grand Total
            </span>
            <AnimatedCounter
              value={grandTotal}
              prefix="₹"
              className="text-2xl font-extrabold text-[var(--text-primary)]"
            />
          </div>

          <button
            type="button"
            onClick={handleSaveSnapshot}
            className="inline-flex items-center gap-2 rounded-2xl bg-[#C7FF3D] px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#090909] hover:bg-[#FF5A1F] hover:text-white transition-colors cursor-pointer"
          >
            {snapshotSaved ? (
              <>
                <Check className="h-4 w-4" />
                Saved To {todayIso}
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Save To Today ({todayIso})
              </>
            )}
          </button>
        </div>
      </div>

      {/* Add Product Form + Quick Scenario Helpers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAddProduct}
          className="lg:col-span-8 rounded-3xl ember-card p-6 sm:p-7 space-y-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <PackagePlus className="h-5 w-5 text-[#FF5A1F]" />
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Add Product Manually
              </h3>
            </div>
            <span className="text-[11px] font-semibold text-[var(--text-muted)]">
              Both Name &amp; Fixed Price are mandatory
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
            <div className="sm:col-span-6">
              <label
                htmlFor="add-product-name"
                className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
              >
                Product Name *
              </label>
              <input
                id="add-product-name"
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="e.g. Schezwan Fried Rice"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3">
              <label
                htmlFor="add-product-price"
                className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
              >
                Fixed Price (₹) *
              </label>
              <input
                id="add-product-price"
                type="number"
                min={1}
                step={1}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="e.g. 60"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 font-mono-num text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[#FF5A1F] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-3 flex items-end">
              <button
                type="submit"
                className="w-full rounded-xl bg-[#FF5A1F] px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#C7FF3D] hover:text-[#090909] transition-colors cursor-pointer"
              >
                + Add Product
              </button>
            </div>
          </div>

          {formError && (
            <p className="text-xs font-semibold text-red-400">{formError}</p>
          )}
          {formSuccess && (
            <p className="text-xs font-semibold text-[#C7FF3D]">{formSuccess}</p>
          )}
        </form>

        {/* Calculation Rule Verification Card */}
        <div className="lg:col-span-4 rounded-3xl ember-card p-6 space-y-3">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
            Master Doc Calculation Rule
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            Example: <strong className="text-[var(--text-primary)]">Veg Noodles = ₹60</strong>. Enter{" "}
            <code className="text-[#C7FF3D]">2</code> (₹120), then enter{" "}
            <code className="text-[#C7FF3D]">4</code> → Combined Qty{" "}
            <code className="text-[#C7FF3D]">6</code> (₹360). Edit price to{" "}
            <code className="text-[#FF5A1F]">₹80</code> → recalculates{" "}
            <code className="text-[#FF5A1F]">6 × ₹80 = ₹480</code>.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={loadVegNoodlesExactDemo}
              className="rounded-xl border border-[#C7FF3D]/40 bg-[#C7FF3D]/10 px-3 py-2 text-[11px] font-bold text-[#C7FF3D] hover:bg-[#C7FF3D] hover:text-[#090909] transition-colors cursor-pointer"
            >
              Load Veg Noodles Example
            </button>
            <button
              type="button"
              onClick={resetBillingToDemoSeed}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[11px] font-bold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
            >
              Reset Seed Data
            </button>
          </div>
        </div>
      </div>

      {/* Product-Wise Billing Cards */}
      {billingProducts.length === 0 ? (
        <div className="rounded-3xl ember-card p-12 text-center space-y-2">
          <p className="font-display text-xl font-bold text-[var(--text-primary)]">
            No Products Added Yet
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            Use the Add Product form above to create rice or noodle items.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {billingProducts.map((product) => (
            <ProductBillingCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
