'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, ProductCategory, ProductSpecifications } from '@/types';
import {
  SparklesIcon,
  TrashIcon,
  PlusIcon,
  CheckIcon,
  CloseIcon,
  SearchIcon,
  BagIcon,
  EyeIcon,
  EyeOffIcon,
} from '@/components/icons';
import {
  CATEGORIES,
  STORE_CONTACT,
  getLocalizedProduct,
  getLocalizedCategory,
} from '@/data/products';
import { ProductImage, isBagTemplateImage } from '@/components/ProductImage';
import { useLanguage } from '@/context/LanguageContext';

export default function AdminPage() {
  const { language, toggleLanguage, t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [pinInput, setPinInput] = useState<string>('');
  const [showPin, setShowPin] = useState<boolean>(false);
  const [pinError, setPinError] = useState<string>('');
  const [isChangingPin, setIsChangingPin] = useState<boolean>(false);
  const [newPin, setNewPin] = useState<string>('');

  // Products state
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastType, setToastType] = useState<'success' | 'error'>('success');

  // Form state
  const [isFormOpen, setIsFormOpen] = useState<boolean>(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');

  // Form Fields (Bilingual)
  const [name, setName] = useState<string>('');
  const [nameEn, setNameEn] = useState<string>('');
  const [code, setCode] = useState<string>('');
  const [subtitle, setSubtitle] = useState<string>('');
  const [subtitleEn, setSubtitleEn] = useState<string>('');
  const [category, setCategory] = useState<ProductCategory>('agricultural-bulk');
  const [categoryName, setCategoryName] = useState<string>('ಕೃಷಿ ಸಾವಯವ ಗೊಬ್ಬರ (Farm Scale)');
  const [originalPrice, setOriginalPrice] = useState<string>('850');
  const [discountedPrice, setDiscountedPrice] = useState<string>('650');
  const [selectedSizes, setSelectedSizes] = useState<string[]>(['40 kg HDPE Sack']);
  const [description, setDescription] = useState<string>('');
  const [usageInstructions, setUsageInstructions] = useState<string>('');
  const [artisanStory, setArtisanStory] = useState<string>('');

  // Specifications
  const [specPackaging, setSpecPackaging] = useState<string>('40 kg Heavy-Duty HDPE Sack');
  const [specForm, setSpecForm] = useState<string>('Granular Aerobic Composted Solid');
  const [specCrops, setSpecCrops] = useState<string>('ಕಬ್ಬು, ಹತ್ತಿ, ಭತ್ತ, ತರಕಾರಿಗಳು, ಹಣ್ಣಿನ ತೋಟಗಳು');
  const [specDosage, setSpecDosage] = useState<string>('10 - 15 ಚೀಲಗಳು ಪ್ರತಿ ಎಕರೆಗೆ');
  const [specShelfLife, setSpecShelfLife] = useState<string>('ತಯಾರಿಸಿದ ದಿನಾಂಕದಿಂದ 12 ತಿಂಗಳು');
  const [specOrigin, setSpecOrigin] = useState<string>('ಧಾರವಾಡ, ಕರ್ನಾಟಕ (Dharwad, Karnataka)');
  const [specComposition, setSpecComposition] = useState<string>(
    'ದೇಶಿ ಹಸುವಿನ ಸಗಣಿ, ಕಾಂಪೋಸ್ಟ್, ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಾಣುಜೀವಿಗಳು, ಜೈವಿಕ ಇಂಗಾಲ'
  );

  const [isBestSeller, setIsBestSeller] = useState<boolean>(false);
  const [isNewArrival, setIsNewArrival] = useState<boolean>(true);
  const [isFeatured, setIsFeatured] = useState<boolean>(true);

  const showToast = useCallback((msg: string, type: 'success' | 'error' = 'success') => {
    setToastMessage(msg);
    setToastType(type);
    setTimeout(() => setToastMessage(''), 3500);
  }, []);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/products?t=${Date.now()}`);
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } catch {
      showToast(t('admin_toast_load_failed'));
    } finally {
      setIsLoading(false);
    }
  }, [showToast, t]);

  // Check session from server asynchronously on mount
  useEffect(() => {
    let isMounted = true;
    async function checkSession() {
      try {
        const res = await fetch('/api/auth/status');
        const data = await res.json();
        if (isMounted && data.authenticated) {
          setIsAuthenticated(true);
        }
      } catch {}
    }
    checkSession();
    return () => {
      isMounted = false;
    };
  }, []);

  // Fetch products whenever authenticated
  useEffect(() => {
    if (!isAuthenticated) return;
    let ignore = false;
    async function load() {
      try {
        const res = await fetch(`/api/products?t=${Date.now()}`);
        const data = await res.json();
        if (!ignore && data.success && Array.isArray(data.products)) {
          setProducts(data.products);
        }
      } catch {
        if (!ignore) {
          showToast(t('admin_toast_load_failed'));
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
  }, [isAuthenticated, showToast, t]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin: pinInput }),
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        setPinError('');
      } else {
        setPinError(
          data.error ||
            (language === 'en'
              ? 'Incorrect PIN. Please try again.'
              : 'ತಪ್ಪಾದ ಪಿನ್ (Incorrect PIN). ದಯವಿಟ್ಟು ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.')
        );
      }
    } catch {
      setPinError(
        language === 'en'
          ? 'Server connection error. Please try again.'
          : 'ಸರ್ವರ್ ಸಂಪರ್ಕ ದೋಷ. ದಯವಿಟ್ಟು ಪುನಃ ಪ್ರಯತ್ನಿಸಿ.'
      );
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch {}
    setIsAuthenticated(false);
    setPinInput('');
  };

  const handleChangePin = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(
      language === 'en'
        ? 'PIN is securely managed via ADMIN_PIN environment variable.'
        : 'ಸುರಕ್ಷಿತ ಸರ್ವರ್ ಪಿನ್ ಕಾನ್ಫಿಗರೇಶನ್ ಮೂಲಕ ಬದಲಾಯಿಸಿ (ADMIN_PIN).'
    );
    setIsChangingPin(false);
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

  // Remove custom image and revert to default bag mockup
  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview('/images/bag.jpg');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    showToast(
      language === 'en'
        ? 'Photo removed. Default bag mockup will be used.'
        : 'ಫೋಟೋ ತೆಗೆದುಹಾಕಲಾಗಿದೆ. ಡೀಫಾಲ್ಟ್ ಚೀಲದ ಮಾದರಿಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.'
    );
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
    setNameEn('');
    setCode(`GG-AGRI-${Math.floor(100 + Math.random() * 900)}`);
    setSubtitle('');
    setSubtitleEn('');
    setCategory('agricultural-bulk');
    setCategoryName('ಕೃಷಿ ಸಾವಯವ ಗೊಬ್ಬರ (Farm Scale)');
    setOriginalPrice('850');
    setDiscountedPrice('650');
    setSelectedSizes(['40 kg HDPE Sack']);
    setDescription('');
    setUsageInstructions('');
    setArtisanStory(
      language === 'en'
        ? 'Agricultural research by Gourishankar Karoshi (Dharwad) under the Farmer-to-Farmer concept.'
        : 'ಗೌರಿಶಂಕರ ಕರೋಶಿ (ಧಾರವಾಡ) ಅವರ ನೈಸರ್ಗಿಕ ಕೃಷಿ ಸಂಶೋಧನೆ ಮತ್ತು ರೈತನಿಂದ ರೈತನಿಗೆ ಪರಿಕಲ್ಪನೆ.'
    );
    setSpecPackaging('40 kg Heavy-Duty HDPE Sack');
    setSpecForm('Granular Aerobic Composted Solid');
    setSpecCrops(
      language === 'en'
        ? 'Sugarcane, cotton, paddy, vegetables, orchards'
        : 'ಕಬ್ಬು, ಹತ್ತಿ, ಭತ್ತ, ತರಕಾರಿಗಳು, ಹಣ್ಣಿನ ತೋಟಗಳು'
    );
    setSpecDosage(language === 'en' ? '10 - 15 sacks per acre' : '10 - 15 ಚೀಲಗಳು ಪ್ರತಿ ಎಕರೆಗೆ');
    setSpecShelfLife(
      language === 'en' ? '12 months from packing date' : 'ತಯಾರಿಸಿದ ದಿನಾಂಕದಿಂದ 12 ತಿಂಗಳು'
    );
    setSpecOrigin('ಧಾರವಾಡ, ಕರ್ನಾಟಕ (Dharwad, Karnataka)');
    setSpecComposition(
      language === 'en'
        ? 'Indigenous cow dung, compost, beneficial microbes, organic carbon'
        : 'ದೇಶಿ ಹಸುವಿನ ಸಗಣಿ, ಕಾಂಪೋಸ್ಟ್, ಉಪಯುಕ್ತ ಸೂಕ್ಷ್ಮಾಣುಜೀವಿಗಳು, ಜೈವಿಕ ಇಂಗಾಲ'
    );
    setIsBestSeller(false);
    setIsNewArrival(true);
    setIsFeatured(true);
    setImagePreview('');
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const openNewForm = () => {
    resetForm();
    setIsFormOpen(true);
  };

  const openEditForm = (prod: Product) => {
    setEditingId(prod.id);
    setName(prod.name);
    setNameEn(prod.nameEn || prod.name);
    setCode(prod.code);
    setSubtitle(prod.subtitle || '');
    setSubtitleEn(prod.subtitleEn || prod.subtitle || '');
    setCategory(prod.category);
    setCategoryName(prod.categoryName);
    setOriginalPrice(prod.originalPrice.toString());
    setDiscountedPrice(prod.discountedPrice.toString());
    setSelectedSizes(prod.sizes || ['40 kg HDPE Sack']);
    setDescription(prod.description);
    setUsageInstructions(prod.usageInstructions || '');
    setArtisanStory(prod.artisanStory);

    if (prod.specifications) {
      setSpecPackaging(prod.specifications.packaging || '');
      setSpecForm(prod.specifications.form || '');
      setSpecCrops(prod.specifications.suitableCrops || '');
      setSpecDosage(prod.specifications.applicationDosage || '');
      setSpecShelfLife(prod.specifications.shelfLife || '');
      setSpecOrigin(prod.specifications.origin || '');
      setSpecComposition(prod.specifications.composition || '');
    }

    setIsBestSeller(!!prod.isBestSeller);
    setIsNewArrival(!!prod.isNewArrival);
    setIsFeatured(!!prod.isFeatured);
    setImagePreview(prod.image);
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setIsFormOpen(true);
  };

  const handleCategorySelect = (val: ProductCategory) => {
    setCategory(val);
    const found = CATEGORIES.find((c) => c.id === val);
    if (found) {
      setCategoryName(found.name);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      showToast(
        language === 'en'
          ? 'Please enter the product name'
          : 'ದಯವಿಟ್ಟು ಉತ್ಪನ್ನದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ'
      );
      return;
    }
    if (!code.trim()) {
      showToast(
        language === 'en'
          ? 'Please enter the product code'
          : 'ದಯವಿಟ್ಟು ಉತ್ಪನ್ನದ ಕೋಡ್ ನಮೂದಿಸಿ'
      );
      return;
    }

    setIsSubmitting(true);
    try {
      let finalImageUrl = imagePreview;

      if (imageFile) {
        const formData = new FormData();
        formData.append('file', imageFile);
        const uploadRes = await fetch('/api/upload', {
          method: 'POST',
          body: formData,
        });
        const uploadData = await uploadRes.json();
        if (!uploadData.success) {
          throw new Error(
            uploadData.error ||
              (language === 'en' ? 'Photo upload failed' : 'ಫೋಟೋ ಅಪ್‌ಲೋಡ್ ವಿಫಲವಾಗಿದೆ')
          );
        }
        finalImageUrl = uploadData.url;
      }

      if (!finalImageUrl) {
        finalImageUrl = '/images/bag.jpg';
      }

      const origPriceNum = parseFloat(originalPrice) || 850;
      const discPriceNum = parseFloat(discountedPrice) || origPriceNum;
      const discountPercent =
        origPriceNum > discPriceNum
          ? Math.round(((origPriceNum - discPriceNum) / origPriceNum) * 100)
          : 0;

      const specifications: ProductSpecifications = {
        packaging: specPackaging.trim() || '40 kg Heavy-Duty HDPE Sack',
        form: specForm.trim() || 'Granular Aerobic Composted Solid',
        suitableCrops: specCrops.trim() || 'ಕಬ್ಬು, ಹತ್ತಿ, ಭತ್ತ, ತರಕಾರಿಗಳು',
        applicationDosage: specDosage.trim() || '10 - 15 ಚೀಲಗಳು ಪ್ರತಿ ಎಕರೆಗೆ',
        shelfLife: specShelfLife.trim() || 'ತಯಾರಿಸಿದ ದಿನಾಂಕದಿಂದ 12 ತಿಂಗಳು',
        origin: specOrigin.trim() || 'ಧಾರವಾಡ, ಕರ್ನಾಟಕ',
        composition: specComposition.trim() || 'ದೇಶಿ ಹಸುವಿನ ಸಗಣಿ, ಕಾಂಪೋಸ್ಟ್, ಸಾವಯವ ಇಂಗಾಲ',
      };

      const catInfo = CATEGORIES.find((c) => c.id === category);

      const productPayload: Product = {
        id: editingId || `gg-${Date.now()}`,
        code: code.trim().toUpperCase(),
        name: name.trim(),
        nameEn: nameEn.trim() || name.trim(),
        subtitle: subtitle.trim() || '100% ನೈಸರ್ಗಿಕ ಸಾವಯವ ಗೊಬ್ಬರ',
        subtitleEn: subtitleEn.trim() || subtitle.trim() || '100% Natural Organic Manure',
        category,
        categoryName,
        categoryNameEn: catInfo?.nameEn || categoryName,
        originalPrice: origPriceNum,
        discountedPrice: discPriceNum,
        discountPercent,
        rating: 5.0,
        reviewCount: editingId
          ? products.find((p) => p.id === editingId)?.reviewCount || 30
          : 12,
        sizes: selectedSizes.length > 0 ? selectedSizes : ['40 kg HDPE Sack'],
        sizesEn: selectedSizes.length > 0 ? selectedSizes : ['40 kg HDPE Sack'],
        image: finalImageUrl,
        galleryImages: [finalImageUrl, '/images/gouri-gobbara-info.png'],
        description:
          description.trim() ||
          'ಗೌರಿಶಂಕರ ಕರೋಶಿ ಅವರ ಆವಿಷ್ಕಾರದೊಂದಿಗೆ ರೂಪಿತವಾದ ನೈಸರ್ಗಿಕ ಸಾವಯವ ಗೊಬ್ಬರ. ಕಡಿಮೆ ನೀರು, ಅಧಿಕ ಇಳುವರಿ ಮತ್ತು ಜೈವಿಕ ಮಣ್ಣಿನ ಪುನಶ್ಚೇತನ.',
        descriptionEn:
          description.trim() ||
          'Natural organic manure formulated under the innovation of Gourishankar Karoshi. Conserves water, increases crop yield, and rejuvenates living soil.',
        usageInstructions: usageInstructions.trim(),
        artisanStory:
          artisanStory.trim() ||
          'ಕೃಷಿ ತಜ್ಞ ಗೌರಿಶಂಕರ ಕರೋಶಿ (ಧಾರವಾಡ) ಅವರ ನೈಸರ್ಗಿಕ ಕೃಷಿ ಸಂಶೋಧನೆ ಮತ್ತು ರೈತನಿಂದ ರೈತನಿಗೆ ಪರಿಕಲ್ಪನೆ.',
        artisanStoryEn:
          artisanStory.trim() ||
          'Agricultural research by researcher Gourishankar Karoshi (Dharwad) under the Farmer-to-Farmer concept.',
        specifications,
        stockStatus: 'in_stock',
        isBestSeller,
        isNewArrival,
        isFeatured,
        accentColor: '#15803d',
      };

      // 2. Save product
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product: productPayload }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(
          data.error ||
            (language === 'en' ? 'Could not save product' : 'ಉತ್ಪನ್ನ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ')
        );
      }

      setProducts(data.products);
      setIsFormOpen(false);
      resetForm();

      if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('gouri-products-updated'));
        try {
          localStorage.setItem('gouri_products_updated', Date.now().toString());
        } catch {}
      }

      showToast(
        editingId
          ? language === 'en'
            ? 'Product updated successfully! ✨'
            : 'ಉತ್ಪನ್ನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ! ✨'
          : language === 'en'
          ? 'New fertilizer product published! 🎉'
          : 'ಹೊಸ ಗೊಬ್ಬರ ಉತ್ಪನ್ನವನ್ನು ಪ್ರಕಟಿಸಲಾಗಿದೆ! 🎉'
      );
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : language === 'en'
          ? 'An error occurred'
          : 'ದೋಷ ಸಂಭವಿಸಿದೆ';
      showToast(msg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string, prodName: string) => {
    const confirmPrompt =
      language === 'en'
        ? `Are you sure you want to remove "${prodName}" from the catalog?`
        : `ನೀವು ನಿಜವಾಗಿಯೂ "${prodName}" ಅನ್ನು ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಲು ಬಯಸುವಿರಾ?`;
    if (!confirm(confirmPrompt)) {
      return;
    }

    try {
      const res = await fetch(`/api/products?id=${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setProducts(data.products);
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('gouri-products-updated'));
          try {
            localStorage.setItem('gouri_products_updated', Date.now().toString());
          } catch {}
        }
        showToast(
          language === 'en'
            ? 'Product removed from catalog'
            : 'ಉತ್ಪನ್ನವನ್ನು ಪಟ್ಟಿಯಿಂದ ತೆಗೆದುಹಾಕಲಾಗಿದೆ'
        );
      } else {
        showToast(language === 'en' ? 'Could not remove product' : 'ತೆಗೆದುಹಾಕಲು ಸಾಧ್ಯವಾಗಿಲ್ಲ');
      }
    } catch {
      showToast(language === 'en' ? 'An error occurred' : 'ದೋಷ ಸಂಭವಿಸಿದೆ');
    }
  };

  const origNum = parseFloat(originalPrice) || 0;
  const discNum = parseFloat(discountedPrice) || 0;
  const calculatedDiscount =
    origNum > discNum ? Math.round(((origNum - discNum) / origNum) * 100) : 0;

  // Filtered products list matching search query in Kannada, English, code, or category
  const filtered = products.filter((p) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      (p.nameEn && p.nameEn.toLowerCase().includes(q)) ||
      p.code.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      (p.categoryNameEn && p.categoryNameEn.toLowerCase().includes(q))
    );
  });

  // 1. PIN Login Screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-forest-950 flex items-center justify-center p-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-mandala-dark opacity-15 pointer-events-none" />

        <div className="relative w-full max-w-md bg-white rounded-3xl p-8 border border-forest-600/30 shadow-2xl text-center space-y-6">
          <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-2 border-forest-600 shadow-xl bg-white p-1 hover:scale-105 transition-transform duration-300">
            <Image
              src="/images/gouri-gobbara-logo.png"
              alt="ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)"
              width={96}
              height={96}
              priority
              className="w-full h-full object-contain"
            />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-soil-950">
              {t('admin_login_title')}
            </h1>
            <p className="text-xs sm:text-sm text-soil-600 font-medium mt-1">
              {t('admin_login_subtitle')}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label
                htmlFor="pin-input"
                className="block text-xs font-bold text-soil-700 text-left mb-1.5"
              >
                {t('admin_login_pin_label')}
              </label>
              <div className="relative flex items-center">
                <input
                  id="pin-input"
                  type={showPin ? 'text' : 'password'}
                  maxLength={10}
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter PIN"
                  className="w-full text-center tracking-widest text-lg font-bold py-3 pl-12 pr-12 rounded-xl border border-soil-300 focus:outline-hidden focus:ring-2 focus:ring-forest-600 text-soil-900 bg-soil-50"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPin(!showPin)}
                  className="absolute right-3 p-1.5 text-soil-400 hover:text-soil-700 transition-colors rounded-lg focus:outline-hidden focus:ring-2 focus:ring-forest-600"
                  title={showPin ? 'Hide PIN' : 'Show PIN'}
                  aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                >
                  {showPin ? (
                    <EyeOffIcon className="w-5 h-5 text-forest-700" />
                  ) : (
                    <EyeIcon className="w-5 h-5 text-soil-400" />
                  )}
                </button>
              </div>
              {pinError && (
                <p className="text-xs text-rose-600 font-semibold mt-1.5">{pinError}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>{t('admin_login_unlock_btn')}</span>
            </button>
          </form>

          <div className="flex items-center justify-between pt-2 border-t border-soil-200 text-xs">
            <Link
              href="/"
              className="text-forest-700 hover:underline font-semibold"
            >
              {t('admin_login_back_home')}
            </Link>

            <button
              type="button"
              onClick={toggleLanguage}
              className="px-2.5 py-1 rounded-md bg-soil-100 hover:bg-soil-200 text-forest-900 font-bold transition-colors"
            >
              🌐 {language === 'kn' ? 'English' : 'ಕನ್ನಡ'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. Authenticated Admin Dashboard
  return (
    <div className="min-h-screen bg-soil-100/70 text-soil-950 pb-20">
      {/* Toast Notification */}
      {toastMessage && (
        <div
          className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-xl shadow-2xl text-xs font-bold animate-in fade-in slide-in-from-top-2 duration-200 flex items-center gap-2 ${
            toastType === 'error'
              ? 'bg-rose-950 text-rose-100 border border-rose-700/80 shadow-rose-950/50'
              : 'bg-forest-900 text-white border border-forest-600 shadow-forest-950/50'
          }`}
        >
          {toastType === 'error' ? (
            <span className="text-rose-400 font-bold text-sm leading-none">⚠️</span>
          ) : (
            <CheckIcon className="w-4 h-4 text-forest-300" />
          )}
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top Admin Navbar */}
      <header className="bg-forest-950 text-white border-b border-forest-800 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10 rounded-full overflow-hidden border border-forest-600 bg-white p-0.5 shrink-0">
              <Image
                src="/images/gouri-gobbara-logo.png"
                alt="ಗೌರಿ ಗೊಬ್ಬರ (Gouri Gobbara)"
                width={40}
                height={40}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white">
                {t('admin_portal_title')}
              </h1>
              <p className="text-[10px] tracking-wider uppercase text-forest-300">
                {t('admin_portal_subtitle')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Direct Language Switcher Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              className="text-xs font-bold px-2.5 sm:px-3 py-1.5 rounded-lg bg-forest-900 hover:bg-forest-800 text-forest-100 border border-forest-700 transition-colors flex items-center gap-1.5 shadow-xs"
              title={language === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಾಯಿಸಿ'}
            >
              <span>🌐</span>
              <span>{language === 'kn' ? 'English' : 'ಕನ್ನಡ'}</span>
            </button>

            <Link
              href="/"
              target="_blank"
              className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-forest-900 hover:bg-forest-800 text-forest-200 border border-forest-700 transition-colors hidden sm:inline-flex items-center gap-1.5"
            >
              <span>{t('admin_view_website')}</span>
            </Link>

            <button
              onClick={() => setIsChangingPin(!isChangingPin)}
              className="text-xs text-forest-300 hover:text-white underline underline-offset-2 hidden md:inline"
            >
              {t('admin_pin_info')}
            </button>

            <button
              onClick={handleLogout}
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-rose-900/60 hover:bg-rose-900 text-rose-200 border border-rose-700/50 transition-colors"
            >
              {t('admin_logout')}
            </button>
          </div>
        </div>

        {/* Change PIN Dropdown Bar */}
        {isChangingPin && (
          <div className="bg-forest-900 p-3 border-t border-forest-700 text-xs">
            <form onSubmit={handleChangePin} className="max-w-md mx-auto flex items-center gap-2">
              <span className="text-forest-200 whitespace-nowrap">{t('admin_pin_label')}</span>
              <input
                type="text"
                value={newPin}
                onChange={(e) => setNewPin(e.target.value)}
                placeholder={t('admin_pin_placeholder')}
                className="flex-1 py-1.5 px-3 rounded-lg text-soil-950 font-bold bg-white outline-hidden"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-forest-700 text-white font-bold hover:bg-forest-600"
              >
                {t('admin_pin_save')}
              </button>
              <button
                type="button"
                onClick={() => setIsChangingPin(false)}
                className="px-2 py-1 text-forest-300 hover:text-white"
              >
                {t('admin_pin_cancel')}
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Metric Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-soil-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-soil-500 uppercase tracking-wider block">
                {t('admin_active_products')}
              </span>
              <span className="text-3xl font-extrabold text-soil-950">{products.length}</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center text-forest-700">
              <BagIcon className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-soil-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-soil-500 uppercase tracking-wider block">
                {t('admin_categories')}
              </span>
              <span className="text-3xl font-extrabold text-soil-950">4</span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center text-forest-700">
              <SparklesIcon className="w-6 h-6" />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-soil-200 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs font-semibold text-soil-500 uppercase tracking-wider block">
                {t('admin_whatsapp_number')}
              </span>
              <span className="font-mono text-sm sm:text-base font-bold text-forest-800 block mt-1">
                {STORE_CONTACT.phone}
              </span>
            </div>
            <div className="w-12 h-12 rounded-xl bg-forest-50 flex items-center justify-center text-forest-700">
              <CheckIcon className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="w-4 h-4 absolute left-3.5 top-3.5 text-soil-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('admin_search_placeholder')}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-soil-300 bg-white text-xs sm:text-sm text-soil-900 placeholder:text-soil-400 focus:outline-hidden focus:ring-2 focus:ring-forest-600 shadow-xs"
            />
          </div>

          <button
            onClick={openNewForm}
            className="px-6 py-3 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <PlusIcon className="w-4 h-4" />
            <span>{t('admin_add_product')}</span>
          </button>
        </div>

        {/* PRODUCT UPLOAD & EDIT FORM MODAL */}
        {isFormOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="relative bg-white rounded-3xl border border-forest-600/30 shadow-2xl max-w-3xl w-full p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto space-y-6">
              {/* Modal Header */}
              <div className="flex items-center justify-between pb-4 border-b border-soil-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center font-bold">
                    <SparklesIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-bold text-soil-950">
                      {editingId ? t('admin_modal_edit_title') : t('admin_modal_add_title')}
                    </h2>
                    <p className="text-xs text-soil-500">{t('admin_modal_desc')}</p>
                  </div>
                </div>

                <button
                  onClick={() => setIsFormOpen(false)}
                  className="p-2 rounded-full hover:bg-soil-100 text-soil-500 hover:text-soil-950 transition-colors"
                >
                  <CloseIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Photo Upload Section */}
                <div className="p-4 rounded-2xl bg-soil-50 border border-soil-200 space-y-3">
                  <label className="block text-xs font-bold text-soil-900 uppercase tracking-wider">
                    {t('admin_field_photo')}
                  </label>

                  <div className="flex flex-col sm:flex-row items-center gap-4">
                    {/* Preview Box with live bag mockup */}
                    <div className="relative w-36 h-28 sm:w-44 sm:h-32 rounded-xl bg-soil-100 border-2 border-dashed border-soil-300 overflow-hidden shrink-0 flex items-center justify-center shadow-inner group">
                      <ProductImage
                        src={imagePreview || '/images/bag.jpg'}
                        alt={name || nameEn || 'Preview'}
                        productName={(language === 'en' ? nameEn || name : name || nameEn) || (language === 'en' ? 'Product Name' : 'ಉತ್ಪನ್ನದ ಹೆಸರು')}
                        subtitle={subtitle}
                        categoryName={categoryName}
                        code={code}
                        fill
                        className="object-cover"
                      />
                      {/* Floating Trash Button on Thumbnail when custom image exists */}
                      {(imageFile || (imagePreview && !isBagTemplateImage(imagePreview))) && (
                        <button
                          type="button"
                          onClick={handleRemoveImage}
                          className="absolute top-2 right-2 p-1.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-md transition-all z-20 cursor-pointer"
                          title={language === 'en' ? 'Remove Image' : 'ಫೋಟೋ ತೆಗೆದುಹಾಕಿ'}
                        >
                          <TrashIcon className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>

                    {/* File Picker & Remove Action */}
                    <div className="flex-1 space-y-2.5 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="block text-xs text-soil-800 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-forest-800 file:text-white hover:file:bg-forest-900 cursor-pointer"
                        />
                        {(imageFile || (imagePreview && !isBagTemplateImage(imagePreview))) && (
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-rose-300 bg-rose-50/80 hover:bg-rose-100 text-rose-700 font-bold text-xs transition-colors shadow-xs cursor-pointer"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                            <span>{language === 'en' ? 'Remove Image' : 'ಫೋಟೋ ತೆಗೆದುಹಾಕಿ'}</span>
                          </button>
                        )}
                      </div>
                      <p className="text-[11px] text-soil-600 leading-relaxed">
                        {(imageFile || (imagePreview && !isBagTemplateImage(imagePreview)))
                          ? language === 'en'
                            ? 'Custom photo attached. Click "Remove Image" to revert to the default Gouri Gobbara bag mockup.'
                            : 'ಕಸ್ಟಮ್ ಫೋಟೋ ಲಗತ್ತಿಸಲಾಗಿದೆ. ಡೀಫಾಲ್ಟ್ ಗೌರಿ ಗೊಬ್ಬರ ಚೀಲದ ಮಾದರಿಗೆ ಮರಳಲು "ಫೋಟೋ ತೆಗೆದುಹಾಕಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.'
                          : t('admin_photo_note')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Basic Info (Bilingual Name & Code) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_name')}
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t('admin_field_name_placeholder')}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 focus:border-forest-600 focus:ring-1 focus:ring-forest-600 outline-hidden text-soil-950 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_name_en')}
                    </label>
                    <input
                      type="text"
                      value={nameEn}
                      onChange={(e) => setNameEn(e.target.value)}
                      placeholder={t('admin_field_name_en_placeholder')}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 focus:border-forest-600 focus:ring-1 focus:ring-forest-600 outline-hidden text-soil-950 font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_code')}
                    </label>
                    <input
                      type="text"
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="e.g. GG-AGRI-040"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 focus:border-forest-600 focus:ring-1 focus:ring-forest-600 outline-hidden font-mono uppercase font-bold text-soil-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_category')}
                    </label>
                    <select
                      value={category}
                      onChange={(e) => handleCategorySelect(e.target.value as ProductCategory)}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 focus:border-forest-600 outline-hidden bg-white text-soil-950 font-semibold"
                    >
                      {CATEGORIES.map((cat) => {
                        const loc = getLocalizedCategory(cat, language);
                        return (
                          <option key={cat.id} value={cat.id}>
                            {loc.name}
                          </option>
                        );
                      })}
                    </select>
                  </div>
                </div>

                {/* 3. Subtitles (Kannada & English) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_subtitle')}
                    </label>
                    <input
                      type="text"
                      value={subtitle}
                      onChange={(e) => setSubtitle(e.target.value)}
                      placeholder={t('admin_field_subtitle_placeholder')}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 focus:border-forest-600 focus:ring-1 focus:ring-forest-600 outline-hidden text-soil-950"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_subtitle_en')}
                    </label>
                    <input
                      type="text"
                      value={subtitleEn}
                      onChange={(e) => setSubtitleEn(e.target.value)}
                      placeholder={t('admin_field_subtitle_en_placeholder')}
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 focus:border-forest-600 focus:ring-1 focus:ring-forest-600 outline-hidden text-soil-950"
                    />
                  </div>
                </div>

                {/* 4. Category Selector Buttons */}
                <div>
                  <label className="block text-xs font-bold text-soil-900 mb-1.5">
                    {t('admin_field_category')}
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs">
                    {CATEGORIES.map((cat) => {
                      const loc = getLocalizedCategory(cat, language);
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleCategorySelect(cat.id)}
                          className={`p-3 rounded-xl border text-left font-semibold transition-all ${
                            category === cat.id
                              ? 'bg-forest-800 text-white border-forest-800 shadow-xs'
                              : 'bg-soil-50 border-soil-200 text-soil-800 hover:bg-forest-50'
                          }`}
                        >
                          {loc.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 5. Pricing & Discount */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-soil-50 border border-soil-200 items-center">
                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_orig_price')}
                    </label>
                    <input
                      type="number"
                      required
                      min={50}
                      value={originalPrice}
                      onChange={(e) => setOriginalPrice(e.target.value)}
                      placeholder="850"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 bg-white text-soil-950 font-bold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_field_disc_price')}
                    </label>
                    <input
                      type="number"
                      required
                      min={50}
                      value={discountedPrice}
                      onChange={(e) => setDiscountedPrice(e.target.value)}
                      placeholder="650"
                      className="w-full text-xs sm:text-sm p-3 rounded-xl border border-soil-300 bg-white text-soil-950 font-bold"
                    />
                  </div>

                  <div className="text-center sm:text-left pt-2 sm:pt-0">
                    <span className="text-[11px] font-semibold text-soil-500 block">
                      {t('admin_auto_discount')}
                    </span>
                    <span className="inline-block mt-1 px-3 py-1 rounded-full bg-forest-800 text-white font-bold text-xs">
                      {calculatedDiscount}% OFF
                    </span>
                  </div>
                </div>

                {/* 6. Packaging Sizes */}
                <div>
                  <label className="block text-xs font-bold text-soil-900 mb-1.5">
                    {t('admin_packaging_sizes')}
                  </label>
                  <div className="flex flex-wrap gap-2 text-xs">
                    {[
                      '40 kg HDPE Sack',
                      '1 Ton (Bulk)',
                      '5 kg Tote Bag',
                      '10 kg (Twin Pack)',
                      '25 kg Sack',
                      '50 kg Farm Pack',
                      '10 kg Bag',
                      '20 kg Pack',
                    ].map((sz) => {
                      const isSel = selectedSizes.includes(sz);
                      return (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => toggleSize(sz)}
                          className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                            isSel
                              ? 'bg-forest-800 text-white border border-forest-800 shadow-xs scale-102'
                              : 'bg-soil-100 text-soil-700 border border-soil-300 hover:bg-forest-50'
                          }`}
                        >
                          {sz} {isSel ? '✓' : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 7. Agricultural Specifications */}
                <div className="space-y-3 pt-2 border-t border-soil-200">
                  <h4 className="text-xs font-bold text-soil-900 uppercase tracking-wider">
                    {t('admin_specs_heading')}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label className="block font-medium text-soil-600 mb-1">
                        {t('admin_spec_packaging')}
                      </label>
                      <input
                        type="text"
                        value={specPackaging}
                        onChange={(e) => setSpecPackaging(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-soil-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-soil-600 mb-1">
                        {t('admin_spec_form')}
                      </label>
                      <input
                        type="text"
                        value={specForm}
                        onChange={(e) => setSpecForm(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-soil-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-soil-600 mb-1">
                        {t('admin_spec_crops')}
                      </label>
                      <input
                        type="text"
                        value={specCrops}
                        onChange={(e) => setSpecCrops(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-soil-300 bg-white"
                      />
                    </div>
                    <div>
                      <label className="block font-medium text-soil-600 mb-1">
                        {t('admin_spec_dosage')}
                      </label>
                      <input
                        type="text"
                        value={specDosage}
                        onChange={(e) => setSpecDosage(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-soil-300 bg-white"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block font-medium text-soil-600 mb-1">
                        {t('admin_spec_composition')}
                      </label>
                      <input
                        type="text"
                        value={specComposition}
                        onChange={(e) => setSpecComposition(e.target.value)}
                        className="w-full p-2.5 rounded-lg border border-soil-300 bg-white"
                      />
                    </div>
                  </div>
                </div>

                {/* 8. Description & Research Story */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_desc_heading')}
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder={t('admin_desc_placeholder')}
                      className="w-full text-xs p-3 rounded-xl border border-soil-300 focus:border-forest-600 outline-hidden text-soil-900"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-soil-900 mb-1">
                      {t('admin_research_heading')}
                    </label>
                    <textarea
                      rows={3}
                      value={artisanStory}
                      onChange={(e) => setArtisanStory(e.target.value)}
                      placeholder={t('admin_research_placeholder')}
                      className="w-full text-xs p-3 rounded-xl border border-soil-300 focus:border-forest-600 outline-hidden text-soil-900"
                    />
                  </div>
                </div>

                {/* 9. Badges Toggles */}
                <div className="flex flex-wrap items-center gap-6 pt-2 text-xs font-semibold text-soil-900">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isBestSeller}
                      onChange={(e) => setIsBestSeller(e.target.checked)}
                      className="w-4 h-4 rounded text-forest-800"
                    />
                    <span>{t('admin_badge_bestseller')}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isNewArrival}
                      onChange={(e) => setIsNewArrival(e.target.checked)}
                      className="w-4 h-4 rounded text-forest-800"
                    />
                    <span>{t('admin_badge_new')}</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isFeatured}
                      onChange={(e) => setIsFeatured(e.target.checked)}
                      className="w-4 h-4 rounded text-forest-800"
                    />
                    <span>{t('admin_badge_featured')}</span>
                  </label>
                </div>

                {/* Submit / Cancel Buttons */}
                <div className="pt-4 border-t border-soil-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsFormOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-soil-300 text-xs font-bold text-soil-700 hover:bg-soil-100 transition-colors"
                  >
                    {t('admin_cancel')}
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 rounded-xl bg-forest-700 hover:bg-forest-800 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    <SparklesIcon className="w-4 h-4" />
                    <span>
                      {isSubmitting
                        ? t('admin_submit_saving')
                        : editingId
                        ? t('admin_submit_update')
                        : t('admin_submit_publish')}
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Existing Products Catalog List */}
        <div className="bg-white rounded-3xl border border-soil-200 shadow-xs overflow-hidden">
          <div className="p-5 sm:p-6 border-b border-soil-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-soil-950">
                {t('admin_published_products')} ({filtered.length})
              </h2>
              <p className="text-xs text-soil-500">{t('admin_published_desc')}</p>
            </div>

            <button
              onClick={fetchProducts}
              className="text-xs text-forest-700 font-semibold hover:underline flex items-center gap-1"
            >
              <span>{t('admin_refresh_list')} ↻</span>
            </button>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-xs text-soil-500">{t('admin_loading')}</div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-xs text-soil-500">{t('admin_no_products')}</div>
          ) : (
            <div className="divide-y divide-soil-100 overflow-x-auto">
              {filtered.map((prod) => {
                const loc = getLocalizedProduct(prod, language);
                return (
                  <div
                    key={prod.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:bg-soil-50/70 transition-colors"
                  >
                    {/* Left: Thumbnail & Details */}
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="relative w-16 h-14 sm:w-20 sm:h-16 rounded-xl overflow-hidden border border-soil-200 shrink-0 bg-soil-100 flex items-center justify-center">
                        <ProductImage
                          src={prod.image}
                          alt={loc.name}
                          productName={loc.name}
                          isThumbnail={true}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-soil-100 text-soil-800">
                            {prod.code}
                          </span>
                          <span className="text-[11px] font-semibold text-forest-700">
                            {loc.categoryName}
                          </span>
                          {prod.isBestSeller && (
                            <span className="text-[10px] bg-forest-100 text-forest-800 px-1.5 py-0.5 rounded font-bold">
                              Best Seller
                            </span>
                          )}
                        </div>

                        <h3 className="font-bold text-sm sm:text-base text-soil-950 truncate max-w-md">
                          {loc.name}
                        </h3>

                        <div className="flex items-center gap-3 text-xs">
                          <span className="font-bold text-forest-900">
                            ₹{prod.discountedPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-soil-400 line-through text-[11px]">
                            ₹{prod.originalPrice.toLocaleString('en-IN')}
                          </span>
                          <span className="text-forest-700 font-semibold text-[11px]">
                            {prod.discountPercent}% OFF
                          </span>
                          <span className="text-soil-500 text-[11px]">
                            • {t('admin_packaging_label')} {loc.sizes?.join(', ')}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Right: Action Buttons */}
                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <Link
                        href={`/products/${prod.id}`}
                        target="_blank"
                        className="px-3 py-1.5 rounded-lg border border-soil-200 text-xs font-semibold text-soil-700 hover:bg-soil-100 transition-colors"
                      >
                        {language === 'en' ? 'Live View ↗' : 'ಲೈವ್ ನೋಡಿ ↗'}
                      </Link>

                      <button
                        onClick={() => openEditForm(prod)}
                        className="px-3 py-1.5 rounded-lg bg-forest-700 hover:bg-forest-800 text-white text-xs font-bold transition-colors shadow-xs"
                      >
                        {t('admin_edit')}
                      </button>

                      <button
                        onClick={() => handleDelete(prod.id, loc.name)}
                        className="p-2 rounded-lg text-rose-700 hover:bg-rose-50 transition-colors"
                        title={t('admin_delete')}
                      >
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
