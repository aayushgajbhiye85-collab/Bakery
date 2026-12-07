import { useEffect, useState } from 'react';
import { CraftAndSchedule } from './components/CraftAndSchedule';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { OrderDrawer } from './components/OrderDrawer';
import { OrderHistoryModal } from './components/OrderHistoryModal';
import { ProductModal } from './components/ProductModal';
import { CartItem, ItemOption, MenuItem, OrderRecord } from './types/bakery';

const CART_STORAGE_KEY = 'hearth_rye_cart_v1';
const ORDERS_STORAGE_KEY = 'hearth_rye_orders_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orderHistory, setOrderHistory] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as OrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderHistory));
    } catch {
      // Ignore storage quota errors
    }
  }, [orderHistory]);

  const totalBagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const addToCart = (
    menuItem: MenuItem,
    option: ItemOption,
    quantity: number,
    note: string
  ) => {
    const unitPrice = Math.max(0.5, menuItem.price + option.priceDelta);
    const normalizedNote = note.trim();
    const cartItemId = `${menuItem.id}__${option.id}__${normalizedNote}`;

    setCart((prev) => {
      const existing = prev.find((c) => c.cartItemId === cartItemId);
      if (existing) {
        return prev.map((c) =>
          c.cartItemId === cartItemId
            ? { ...c, quantity: Math.min(20, c.quantity + quantity) }
            : c
        );
      }
      return [
        ...prev,
        {
          cartItemId,
          menuItemId: menuItem.id,
          name: menuItem.name,
          category: menuItem.category,
          unitPrice,
          selectedOptionLabel: option.label,
          quantity,
          note: normalizedNote || undefined,
          imageUrl: menuItem.imageUrl,
          artworkVariant: menuItem.artworkVariant,
        },
      ];
    });

    setRecentlyAddedId(menuItem.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === menuItem.id ? null : curr));
    }, 1200);
  };

  const handleQuickAdd = (item: MenuItem) => {
    const defaultOption = item.options[0];
    addToCart(item, defaultOption, 1, '');
  };

  const handleUpdateQuantity = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleOrderConfirmed = (order: OrderRecord) => {
    setOrderHistory((prev) => [order, ...prev].slice(0, 10));
    setCart([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A1917]">
      <Navbar cartCount={totalBagCount} onOpenBag={() => setIsBagOpen(true)} />

      <main className="flex-1">
        <Hero onStartOrder={() => setIsBagOpen(true)} />

        <MenuSection
          onSelectItem={(item) => setSelectedItem(item)}
          onQuickAdd={handleQuickAdd}
          recentlyAddedId={recentlyAddedId}
          orderHistoryCount={orderHistory.length}
          onOpenOrderHistory={() => setIsHistoryOpen(true)}
        />

        <CraftAndSchedule />
      </main>

      <Footer onOpenBag={() => setIsBagOpen(true)} />

      <ProductModal
        key={selectedItem?.id ?? 'closed'}
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onAddToCart={addToCart}
      />

      <OrderDrawer
        isOpen={isBagOpen}
        onClose={() => setIsBagOpen(false)}
        items={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOrderConfirmed={handleOrderConfirmed}
      />

      <OrderHistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        orders={orderHistory}
      />
    </div>
  );
}
