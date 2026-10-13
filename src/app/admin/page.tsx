'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, BangleCategory } from '@/types';
import {
  SparklesIcon,
  TrashIcon,
  PlusIcon,
  CheckIcon,
  CloseIcon,
  SearchIcon,
  BagIcon,
} from '@/components/icons';

const DEFAULT_PIN = '9535';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [savedPin, setSavedPin] = useState<string>(DEFAULT_PIN);
  const [isChangingPin, setIsChangingPin] = useState<boolean>(false);
  const [newPin, setNewPin] = useState<string>('');

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string>('');

  // Form state
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  // Form Fields
  const [name, setName] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [subtitle, setSubtitle] = useState<string>('');
  const [category, setCategory] = useState<BangleCategory>('silk-thread-pearl');
  const [categoryName, setCategoryName] = useState<string>('Silk Thread & Mirror Work');
  const [originalPrice, setOriginalPrice] = useState<string>('2200');
  const [discountedPrice, setDiscountedPrice] = useState<string>('1650');
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['2.4', '2.6', '2.8']);
  const [description, setDescription] = useState<string>('');
  const [artisanStory, setArtisanStory] = useState<string>('');
  const [packageContents, setPackageContents] = useState<string>('Set of Handcrafted Bangles, Velvet Pouch');
  const [isBestSeller, setIsBestSeller] = useState<boolean>(false);
  const [isNewArrival, setIsNewArrival] = useState<boolean>(true);
  const [isFeatured, setIsFeatured] = useState<boolean>(true);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  }, []);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/products');
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } catch {
      showToast('Failed to load products');
    } finally {
      setIsLoading(false);
    }
  }, [showToast]);

  // Check auth from localStorage asynchronously to prevent cascading renders
  useEffect(() => {
    const timer = setTimeout(() => {
      const authStatus = localStorage.getItem('jb_admin_auth');
      const storedCustomPin = localStorage.getItem('jb_admin_pin');
      if (storedCustomPin && storedCustomPin !== '1234') {
        setSavedPin(storedCustomPin);
      } else {
        setSavedPin('9535');
        if (storedCustomPin === '1234') {
          localStorage.removeItem('jb_admin_pin');
        }
      }
      if (authStatus === 'true') {
        setIsAuthenticated(true);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Fetch products whenever authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    let ignore = false;
    async function load() {
      try {
        const res = await fetch('/api/products');
        const data = await res.json();
        if (!ignore && data.success && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      } catch {
        if (!ignore) {
          showToast('Failed to load products');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }
    load();
    return () => {
      ignore = true;
    };
  }, [isAuthenticated, showToast]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput === savedPin) {
      setIsAuthenticated(true);
      localStorage.setItem('jb_admin_auth', 'true');
      setPinError('');
    } else {
      setPinError('Incorrect PIN. Please try again.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('jb_admin_auth');
    setPinInput('');
  };

  const handleChangePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.trim().length < 4) {
      showToast('PIN must be at least 4 digits');
      return;
    }
    setSavedPin(newPin.trim());
    localStorage.setItem('jb_admin_pin', newPin.trim());
    setIsChangingPin(false);
    setNewPin('');
    showToast('Admin PIN successfully updated!');
  };

  // Image file change
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  // Toggle size
  const toggleSize = (size: string) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  // Reset form
  const resetForm = () => {
    setEditingId(null);
    setName('');
    setCode(`JB-SLK-${Math.floor(100 + Math.random() * 900)}`);
    setSubtitle('');
    setCategory('silk-thread-pearl');
    setCategoryName('Silk Thread & Mirror Work');
    setOriginalPrice('2200');
    setDiscountedPrice('1650');
    setSelectedSizes(['2.4', '2.6', '2.8']);
    setDescription('');
    setArtisanStory('Personally designed and wrapped by hand by Shruti with vibrant silk thread and sparkling kundan stones.');
    setPackageContents('Set of Handcrafted Bangles, Protective Velvet Box');
    setIsBestSeller(false);
    setIsNewArrival(true);
    setIsFeatured(true);
    setImageFile(null);
    setImagePreview('');
  };

  const openNewForm = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEditForm = (prod: Product) => {
    setEditingId(prod.id);
    setName(prod.name);
    setCode(prod.code);
    setSubtitle(prod.subtitle || '');
    setCategory(prod.category);
    setCategoryName(prod.categoryName);
    setOriginalPrice(prod.originalPrice.toString());
    setDiscountedPrice(prod.discountedPrice.toString());
    setSelectedSizes(prod.sizes || ['2.4', '2.6', '2.8']);
    setDescription(prod.description);
    setArtisanStory(prod.artisanStory);
    setPackageContents(prod.specifications.packageContents || 'Set of Handcrafted Bangles, Velvet Gift Pouch');
    setIsBestSeller(!!prod.isBestSeller);
    setIsNewArrival(!!prod.isNewArrival);
    setIsFeatured(!!prod.isFeatured);
    setImagePreview(prod.image);
    setImageFile(null);
    setIsFormOpen(true);
  };

  const handleCategorySelect = (val: BangleCategory) => {
    setCategory(val);
    if (val === 'temple-antique') setCategoryName('Antique & Kundan');
    else if (val === 'silk-thread-pearl') setCategoryName('Silk Thread & Mirror Work');
    else if (val === 'bridal-sets') setCategoryName('Festive Silk Stacks');
    else setCategoryName('Handmade Bangles');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast('Please enter a bangle name');
      return;
    }
    if (!code.trim()) {
      showToast('Please enter a product code');
      return;
    }

    setIsSubmitting(true);
    try {
      let finalImageUrl = imagePreview;

      // 1. Upload file if selected
      if (imageFile) {
        const formData = new FormData();
        formData.append('file', imageFile);
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (!uploadData.success) {
          throw new Error(uploadData.error || 'Failed to upload photo');
        }
        finalImageUrl = uploadData.url;
      }

      if (!finalImageUrl) {
        finalImageUrl = '/images/products/images1.jpg'; // fallback
      }

      const origPriceNum = parseFloat(originalPrice) || 2000;
      const discPriceNum = parseFloat(discountedPrice) || origPriceNum;
      const discountPercent =
        origPriceNum > discPriceNum
          ? Math.round(((origPriceNum - discPriceNum) / origPriceNum) * 100)
          : 0;

      const productPayload: Product = {
        id: editingId || `jb-${Date.now()}`,
        code: code.trim().toUpperCase(),
        name: name.trim(),
        subtitle: subtitle.trim() || `Handcrafted by Shruti with silk thread & kundan work`,
        category,
        categoryName,
        originalPrice: origPriceNum,
        discountedPrice: discPriceNum,
        discountPercent,
        rating: 5.0,
        reviewCount: editingId ? (products.find((p) => p.id === editingId)?.reviewCount || 24) : 12,
        sizes: selectedSizes.length > 0 ? selectedSizes : ['2.4', '2.6', '2.8'],
        image: finalImageUrl,
        galleryImages: [finalImageUrl],
        description:
          description.trim() ||
          `Handcrafted bangles designed and assembled by hand by Shruti. Featuring elegant silk thread wrapping, sparkling kundan stones, and comfortable wrist fitting.`,
        artisanStory:
          artisanStory.trim() ||
          `Personally designed and handcrafted by Shruti. Made with patience and love to add charm to your festive celebrations.`,
        specifications: {
          baseMetal: 'Comfortable Core Wrapped in Pure Silk Thread',
          plating: 'Gold-Tone Finish Kundan Settings',
          weightGrams: 65,
          stoneType: 'Kundan Stones & Glass Mirrors',
          closureType: 'Classic Slip-on Fit',
          careInstructions: 'Store in an airtight pouch. Keep away from water and sprays.',
          packageContents: packageContents.trim(),
          artisanLocation: 'Handcrafted by Shruti',
        },
        stockStatus: 'in_stock',
        isBestSeller,
        isNewArrival,
        isFeatured,
        accentColor: '#831B2C',
      };

      // 2. Save product
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: productPayload }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(data.error || 'Failed to save product');
      }

      setProducts(data.products);
      setIsFormOpen(false);
      resetForm();
      showToast(editingId ? 'Bangle updated successfully! ✨' : 'New bangle published live! 🎉');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error saving bangle';
      showToast(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, prodName: string) => {
    if (!confirm(`Are you sure you want to remove "${prodName}" from the catalog?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
        showToast('Bangle removed from catalog');
      } else {
        showToast('Failed to delete bangle');
      }
    } catch {
      showToast('Error removing bangle');
    }
  };

  const origNum = parseFloat(originalPrice) || 0;
  const discNum = parseFloat(discountedPrice) || 0;
  const calculatedDiscount =
    origNum > discNum ? Math.round(((origNum - discNum) / origNum) * 100) : 0;

  // Filtered products list
  const filtered = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.categoryName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 1. PIN Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-maroon-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-mandala-dark opacity-20 pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-gold-500/10 blur-3xl pointer-events-none" />

        <div className="relative w-full max-w-md bg-white rounded-3xl p-8 border-2 border-gold-400 shadow-2xl text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-full bg-maroon-900 border-2 border-gold-400 flex items-center justify-center text-gold-300 shadow-md">
            <SparklesIcon className="w-8 h-8" />
          </div>

          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-maroon-950">
              Jai Bhavani Bangles
            </h1>
            <p className="text-xs sm:text-sm text-ivory-800 font-medium mt-1">
              Shruti&apos;s Studio • Bangle Upload Portal
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="pin-input" className="block text-xs font-semibold text-ivory-800 text-left mb-1.5">
                Enter Studio Admin PIN
              </label>
              <input
                id="pin-input"
                type="password"
                maxLength={10}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter PIN"
                className="w-full text-center tracking-widest text-lg font-bold py-3 px-4 rounded-xl border border-gold-300 focus:outline-none focus:ring-2 focus:ring-gold-500 text-maroon-950 bg-ivory-50/50"
                autoFocus
              />
              {pinError && <p className="text-xs text-rose-600 font-semibold mt-1.5">{pinError}</p>}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950 font-bold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
            >
              <span>Unlock Admin Dashboard</span>
            </button>
          </form>

          <div className="pt-2 border-t border-ivory-200 text-xs text-ivory-700 text-center">
            <Link href="/" className="text-maroon-800 hover:underline">
              ← Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 2. Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-ivory-100/60 text-ivory-950 pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-maroon-900 text-gold-200 px-5 py-3 rounded-xl shadow-2xl border border-gold-400 text-xs font-bold animate-in fade-in slide-in-from-top-2 duration-200 flex items-center gap-2">
          <CheckIcon className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Navbar */}
      <header className="bg-maroon-950 text-ivory-50 border-b-2 border-gold-400 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-maroon-900 border border-gold-400 flex items-center justify-center text-gold-300 shrink-0">
              <SparklesIcon className="w-5 h-5" />
            </div>
            <div>
              <h1 className="font-serif text-lg sm:text-xl font-bold text-gold-gradient">
                Jai Bhavani Studio Admin
              </h1>
              <p className="text-[10px] tracking-wider uppercase text-ivory-200/80">
                Welcome, Shruti • Direct Bangle Manager
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-maroon-900 hover:bg-maroon-800 text-gold-300 border border-gold-400/30 transition-colors hidden sm:inline-flex items-center gap-1.5"
            >
              <span>View Live Website ↗</span>
            </Link>

            <button
              onClick={() => setIsChangingPin(!isChangingPin)}
              className="text-xs text-ivory-300 hover:text-gold-300 underline underline-offset-2 hidden md:inline"
            >
              Change PIN
            </button>

            <button
              onClick={handleLogout}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-900 text-rose-200 border border-rose-700/50 transition-colors"
            >
              Log Out
            </button>
          </div>
        </div>

        {/* Change PIN Dropdown Bar */}
        {isChangingPin && (
          <div className="bg-maroon-900 p-3 border-t border-gold-400/30 text-xs">
            <form onSubmit={handleChangePin} className="max-w-md mx-auto flex items-center gap-2">
              <span className="text-ivory-200 whitespace-nowrap">New PIN:</span>
              <input
                type="text"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder="Enter new 4+ digit PIN"
                className="flex-1 py-1.5 px-3 rounded-lg text-maroon-950 font-bold bg-white outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-gold-400 text-maroon-950 font-bold hover:bg-gold-300"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsChangingPin(false)}
                className="px-2 py-1 text-ivory-300 hover:text-white"
              >
                Cancel
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-gold-300/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-ivory-700 uppercase tracking-wider block">
                Total Live Bangles
              </span>
              <span className="font-serif text-3xl font-extrabold text-maroon-950">
                {products.length}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gold-100 flex items-center justify-center text-maroon-900">
              <BagIcon className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gold-300/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-ivory-700 uppercase tracking-wider block">
                Active Categories
              </span>
              <span className="font-serif text-3xl font-extrabold text-maroon-950">3</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-800">
              <SparklesIcon className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-gold-300/80 shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-ivory-700 uppercase tracking-wider block">
                Direct WhatsApp
              </span>
              <span className="font-mono text-sm sm:text-base font-bold text-emerald-800 block mt-1">
                +91 95355 75772
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-700">
              <CheckIcon className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="w-4 h-4 absolute left-3.5 top-3.5 text-ivory-600 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search existing bangles by name, code or category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gold-300 bg-white text-xs sm:text-sm text-maroon-950 placeholder:text-ivory-700/60 focus:outline-none focus:ring-2 focus:ring-gold-500 shadow-sm"
            />
          </div>

          <button
            onClick={openNewForm}
            className="px-6 py-3 rounded-xl bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950 font-bold text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            <span>Upload New Bangle</span>
          </button>
        </div>

        {/* BANGLE UPLOAD & EDIT FORM MODAL / DRAWER */}
        {isFormOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
            <div className="relative bg-white rounded-3xl border-2 border-gold-400 shadow-2xl max-w-3xl w-full p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto space-y-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-ivory-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gold-100 text-maroon-900 flex items-center justify-center font-bold">
                    <SparklesIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-maroon-950">
                      {editingId ? 'Edit Bangle Details' : 'Upload New Handcrafted Bangle'}
                    </h2>
                    <p className="text-xs text-ivory-800">
                      Fill in the details below to publish live on your public catalog
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 rounded-full hover:bg-ivory-200/60 text-ivory-700 hover:text-maroon-950 transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Photo Upload Section */}
                <div className="p-4 rounded-2xl bg-ivory-50 border border-gold-300/80 space-y-3">
                  <label className="block text-xs font-bold text-maroon-950 uppercase tracking-wider">
                    Bangle Photo (Upload from Phone / Computer) *
                  </label>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Preview Box */}
                    <div className="relative w-32 h-32 rounded-xl bg-white border-2 border-dashed border-gold-400 overflow-hidden shrink-0 flex items-center justify-center shadow-inner">
                      {imagePreview ? (
                        <Image
                          src={imagePreview}
                          alt="Bangle preview"
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="text-center p-2 text-ivory-600 text-xs">
                          <span>No photo chosen</span>
                        </div>
                      )}
                    </div>

                    {/* File Picker */}
                    <div className="flex-1 space-y-2 text-xs">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="block w-full text-xs text-ivory-800 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-maroon-900 file:text-gold-200 hover:file:bg-maroon-800 cursor-pointer"
                      />
                      <p className="text-[11px] text-ivory-700">
                        Supports JPG, PNG, WEBP. Photos are automatically saved to your store&apos;s product folder.
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ivory-900 mb-1">
                      Bangle Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Royal Neelam Silk Thread Bangle Set"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-ivory-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none text-maroon-950 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ivory-900 mb-1">
                      Product Code *
                    </label>
                    <input
                      type="text"
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="e.g. JB-SLK-104"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-ivory-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none font-mono uppercase font-bold text-maroon-950"
                    />
                  </div>
                </div>

                {/* 3. Subtitle / One-Liner */}
                <div>
                  <label className="block text-xs font-bold text-ivory-900 mb-1">
                    One-Line Subtitle
                  </label>
                  <input
                    type="text"
                    value={subtitle}
                    onChange={(e) => setSubtitle(e.target.value)}
                    placeholder="e.g. Handcrafted Deep Blue Silk Thread Bangles with Golden Kundan Creepers"
                    className="w-full text-xs sm:text-sm p-3 rounded-xl border border-ivory-300 focus:border-gold-500 focus:ring-1 focus:ring-gold-500 outline-none text-maroon-950"
                  />
                </div>

                {/* 4. Category Selector */}
                <div>
                  <label className="block text-xs font-bold text-ivory-900 mb-1.5">
                    Category Collection
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => handleCategorySelect('temple-antique')}
                      className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                        category === 'temple-antique'
                          ? 'bg-maroon-900 text-gold-300 border-gold-400 shadow-sm'
                          : 'bg-ivory-50 border-ivory-200 text-ivory-900 hover:bg-gold-50'
                      }`}
                    >
                      🌸 Antique & Kundan
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCategorySelect('silk-thread-pearl')}
                      className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                        category === 'silk-thread-pearl'
                          ? 'bg-maroon-900 text-gold-300 border-gold-400 shadow-sm'
                          : 'bg-ivory-50 border-ivory-200 text-ivory-900 hover:bg-gold-50'
                      }`}
                    >
                      🧵 Silk Thread & Mirrors
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCategorySelect('bridal-sets')}
                      className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                        category === 'bridal-sets'
                          ? 'bg-maroon-900 text-gold-300 border-gold-400 shadow-sm'
                          : 'bg-ivory-50 border-ivory-200 text-ivory-900 hover:bg-gold-50'
                      }`}
                    >
                      🌈 Festive Silk Stacks
                    </button>
                  </div>
                </div>

                {/* 5. Pricing & Discount */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-ivory-50 border border-gold-300/80 items-center">
                  <div>
                    <label className="block text-xs font-bold text-ivory-900 mb-1">
                      Original Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={100}
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      placeholder="e.g. 2400"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-ivory-300 bg-white text-maroon-950 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ivory-900 mb-1">
                      Offer Price (₹) *
                    </label>
                    <input
                      type="number"
                      required
                      min={50}
                      value={discountedPrice}
                      onChange={(e) => setDiscountedPrice(e.target.value)}
                      placeholder="e.g. 1800"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-ivory-300 bg-white text-maroon-950 font-bold"
                    />
                  </div>

                  <div className="text-center sm:text-left pt-2 sm:pt-0">
                    <span className="text-[11px] font-semibold text-ivory-700 block">
                      Auto Discount Badge:
                    </span>
                    <span className="inline-block mt-1 px-3 py-1 rounded-full bg-maroon-800 text-gold-300 font-bold text-xs border border-gold-400/40">
                      {calculatedDiscount}% OFF
                    </span>
                  </div>
                </div>

                {/* 6. Wrist Sizes */}
                <div>
                  <label className="block text-xs font-bold text-ivory-900 mb-1.5">
                    Available Wrist Sizes (Click to toggle):
                  </label>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {['2.2', '2.4', '2.6', '2.8', '2.10'].map((size) => {
                      const isSel = selectedSizes.includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleSize(size)}
                          className={`px-3 py-1.5 rounded-lg font-mono font-bold transition-all ${
                            isSel
                              ? 'bg-maroon-900 text-gold-300 border border-gold-400 shadow-sm scale-105'
                              : 'bg-ivory-100 text-ivory-800 border border-ivory-300 hover:bg-gold-50'
                          }`}
                        >
                          Size {size} {isSel ? '✓' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 7. Description & Artisan Story */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-ivory-900 mb-1">
                      Bangle Description
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the colors, silk finish, and stone motifs..."
                      className="w-full text-xs p-3 rounded-xl border border-ivory-300 focus:border-gold-500 outline-none text-ivory-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-ivory-900 mb-1">
                      Handmade Story / Karigar Notes
                    </label>
                    <textarea
                      rows={3}
                      value={artisanStory}
                      onChange={(e) => setArtisanStory(e.target.value)}
                      placeholder="e.g. Handcrafted by Shruti with fine silk threads..."
                      className="w-full text-xs p-3 rounded-xl border border-ivory-300 focus:border-gold-500 outline-none text-ivory-900"
                    />
                  </div>
                </div>

                {/* 8. Package Contents */}
                <div>
                  <label className="block text-xs font-bold text-ivory-900 mb-1">
                    Package Contents
                  </label>
                  <input
                    type="text"
                    value={packageContents}
                    onChange={(e) => setPackageContents(e.target.value)}
                    placeholder="e.g. Set of 6 Handcrafted Silk Thread Bangles, Protective Velvet Box"
                    className="w-full text-xs p-3 rounded-xl border border-ivory-300 outline-none"
                  />
                </div>

                {/* 9. Badges Toggles */}
                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-ivory-900">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isBestSeller}
                      onChange={(e) => setIsBestSeller(e.target.checked)}
                      className="w-4 h-4 rounded text-maroon-800"
                    />
                    <span>Best Seller Badge</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isNewArrival}
                      onChange={(e) => setIsNewArrival(e.target.checked)}
                      className="w-4 h-4 rounded text-maroon-800"
                    />
                    <span>New Arrival Badge</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="w-4 h-4 rounded text-maroon-800"
                    />
                    <span>Featured on Home Page</span>
                  </label>
                </div>

                {/* Submit / Cancel Buttons */}
                <div className="pt-4 border-t border-ivory-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-ivory-300 text-xs font-bold text-ivory-800 hover:bg-ivory-100 transition-colors"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 rounded-xl bg-gold-400 hover:bg-gold-300 active:bg-gold-500 text-maroon-950 font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    <SparklesIcon className="w-4 h-4 text-maroon-950" />
                    <span>{isSubmitting ? 'Saving to Catalog...' : editingId ? 'Update Bangle' : 'Publish Bangle to Catalog'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Existing Bangles Catalog List */}
        <div className="bg-white rounded-3xl border border-gold-300/80 shadow-sm overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-ivory-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-maroon-950">
                Live Bangle Catalog ({filtered.length})
              </h2>
              <p className="text-xs text-ivory-800">
                All bangles currently visible to customers on the website
              </p>
            </div>

            <button
              onClick={fetchProducts}
              className="text-xs text-maroon-800 font-semibold hover:underline flex items-center gap-1"
            >
              <span>Refresh List ↻</span>
            </button>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-xs text-ivory-700">Loading bangles...</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-xs text-ivory-700">
              No bangles match &quot;{searchQuery}&quot;. Click &apos;Upload New Bangle&apos; to add one.
            </div>
          ) : (
            <div className="divide-y divide-ivory-100 overflow-x-auto">
              {filtered.map((prod) => (
                <div
                  key={prod.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-ivory-50/60 transition-colors"
                >
                  {/* Left: Thumbnail & Details */}
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-gold-300 shrink-0 bg-ivory-100 shadow-sm">
                      <Image
                        src={prod.image}
                        alt={prod.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-ivory-200/80 text-maroon-950">
                          {prod.code}
                        </span>
                        <span className="text-[11px] font-semibold text-emerald-800">
                          {prod.categoryName}
                        </span>
                        {prod.isBestSeller && (
                          <span className="text-[10px] bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded font-bold">
                            Best Seller
                          </span>
                        )}
                      </div>

                      <h3 className="font-serif font-bold text-sm sm:text-base text-maroon-950 truncate max-w-md">
                        {prod.name}
                      </h3>

                      <div className="flex items-center gap-3 text-xs">
                        <span className="font-bold text-maroon-900">
                          ₹{prod.discountedPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-ivory-700 line-through text-[11px]">
                          ₹{prod.originalPrice.toLocaleString('en-IN')}
                        </span>
                        <span className="text-emerald-700 font-semibold text-[11px]">
                          {prod.discountPercent}% OFF
                        </span>
                        <span className="text-ivory-600 text-[11px]">
                          • Sizes: {prod.sizes?.join(', ')}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right: Action Buttons */}
                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <Link
                      href={`/products/${prod.id}`}
                      target="_blank"
                      className="px-3 py-1.5 rounded-lg border border-ivory-300 text-xs font-semibold text-ivory-800 hover:bg-ivory-100 transition-colors"
                    >
                      View Live ↗
                    </Link>

                    <button
                      onClick={() => openEditForm(prod)}
                      className="px-3 py-1.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-maroon-950 text-xs font-bold transition-colors shadow-sm"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(prod.id, prod.name)}
                      className="p-2 rounded-lg text-rose-700 hover:bg-rose-50 transition-colors"
                      title="Delete bangle"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
