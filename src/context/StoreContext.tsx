import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { Product } from '../data/shop';

export interface BagItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  priceUsd: number;
  priceLabel: string;
  image: string;
  variant: string;
  size?: string;
  quantity: number;
}

interface StoreContextValue {
  bag: BagItem[];
  wishlist: string[];
  bagCount: number;
  bagSubtotal: number;
  isBagOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  toastMessage: string | null;
  addToBag: (product: Product, opts?: { variant?: string; size?: string; quantity?: number }) => void;
  updateBagQty: (key: string, quantity: number) => void;
  removeFromBag: (key: string) => void;
  clearBag: () => void;
  toggleWishlist: (productId: string, productName?: string) => void;
  isInWishlist: (productId: string) => boolean;
  setBagOpen: (open: boolean) => void;
  setWishlistOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickViewProduct: (product: Product | null) => void;
  showToast: (message: string) => void;
}

const BAG_STORAGE_KEY = 'aurelle-demo-bag';
const WISHLIST_STORAGE_KEY = 'aurelle-demo-wishlist';

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem(BAG_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as BagItem[]) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [isBagOpen, setBagOpen] = useState(false);
  const [isWishlistOpen, setWishlistOpen] = useState(false);
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // Ignore storage quota issues in demo mode
    }
  }, [bag]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota issues in demo mode
    }
  }, [wishlist]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const id = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(id);
  }, [toastMessage]);

  const addToBag = useCallback(
    (
      product: Product,
      opts?: { variant?: string; size?: string; quantity?: number }
    ) => {
      const variant = opts?.variant ?? product.variants[0]?.name ?? 'Signature Gold';
      const size = opts?.size ?? product.sizes?.[0];
      const quantity = Math.max(1, opts?.quantity ?? 1);
      const key = `${product.id}__${variant}__${size ?? 'std'}`;

      setBag((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            slug: product.slug,
            name: product.name,
            priceUsd: product.priceUsd,
            priceLabel: product.priceLabel,
            image: product.images[0],
            variant,
            size,
            quantity,
          },
        ];
      });

      showToast(`${product.name} added to bag`);
      setBagOpen(true);
    },
    [showToast]
  );

  const updateBagQty = useCallback((key: string, quantity: number) => {
    setBag((prev) => {
      if (quantity <= 0) {
        return prev.filter((item) => item.key !== key);
      }
      return prev.map((item) =>
        item.key === key ? { ...item, quantity } : item
      );
    });
  }, []);

  const removeFromBag = useCallback((key: string) => {
    setBag((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(productName ? `Removed ${productName} from wishlist` : 'Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast(productName ? `Saved ${productName} to wishlist` : 'Saved to wishlist');
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);
  const bagSubtotal = bag.reduce((sum, item) => sum + item.priceUsd * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        bag,
        wishlist,
        bagCount,
        bagSubtotal,
        isBagOpen,
        isWishlistOpen,
        isSearchOpen,
        quickViewProduct,
        toastMessage,
        addToBag,
        updateBagQty,
        removeFromBag,
        clearBag,
        toggleWishlist,
        isInWishlist,
        setBagOpen,
        setWishlistOpen,
        setSearchOpen,
        setQuickViewProduct,
        showToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}
