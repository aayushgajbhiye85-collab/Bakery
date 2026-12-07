import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { PICKUP_WINDOWS } from '../data/menu';
import {
  CartItem,
  CustomerDetails,
  FulfillmentMode,
  OrderRecord,
  PaymentMethod,
} from '../types/bakery';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onOrderConfirmed: (order: OrderRecord) => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

const FREE_DELIVERY_THRESHOLD = 35;
const COURIER_FEE = 4.5;
const TAX_RATE = 0.085;

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onOrderConfirmed,
}) => {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [fulfillmentMode, setFulfillmentMode] = useState<FulfillmentMode>('pickup');
  const [pickupWindow, setPickupWindow] = useState<string>(PICKUP_WINDOWS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('counter');
  const [customer, setCustomer] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    orderNote: '',
  });
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof CustomerDetails, string>>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const deliveryFee =
    fulfillmentMode === 'courier' && subtotal > 0 && subtotal < FREE_DELIVERY_THRESHOLD
      ? COURIER_FEE
      : 0;
  const tax = subtotal * TAX_RATE;
  const total = subtotal + deliveryFee + tax;
  const amountToFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);

  if (!isOpen) return null;

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
      setConfirmedOrder(null);
    }
    onClose();
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof CustomerDetails, string>> = {};

    if (customer.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (customer.phone.replace(/\D/g, '').length < 7) {
      errors.phone = 'Please enter a valid contact phone number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
      errors.email = 'Please enter a valid email for your receipt.';
    }
    if (fulfillmentMode === 'courier' && customer.address.trim().length < 6) {
      errors.address = 'Please provide a street address for local courier delivery.';
    }

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    const orderNum = `HR-${Math.floor(1040 + Math.random() * 8900)}`;
    const newOrder: OrderRecord = {
      orderNumber: orderNum,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      fulfillmentMode,
      pickupWindow,
      paymentMethod,
      customer: { ...customer },
      items: [...items],
      subtotal,
      deliveryFee,
      tax,
      total,
      status: 'Confirmed',
    };

    setConfirmedOrder(newOrder);
    onOrderConfirmed(newOrder);
    setStep('confirmed');
    setFormErrors({});
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1917]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Order bag and checkout"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FAF9F6] h-full border-l border-[#E6E2DA] shadow-2xl flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#E6E2DA] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                aria-label="Back to bag"
                className="p-1.5 -ml-1.5 rounded-lg text-[#57534E] hover:text-[#1A1917] hover:bg-[#F3F1EC] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-xl font-medium text-[#1A1917]">
              {step === 'bag' && 'Your Order Bag'}
              {step === 'checkout' && 'Pickup & Contact Details'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close order drawer"
            className="p-2 rounded-lg text-[#57534E] hover:text-[#1A1917] hover:bg-[#F3F1EC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <div className="p-5 bg-white border border-[#E6E2DA] rounded-xl">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#234235] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-mono text-[#234235] font-medium">
                    Order #{confirmedOrder.orderNumber} Confirmed
                  </p>
                  <h3 className="mt-1 font-display text-xl font-medium text-[#1A1917]">
                    {confirmedOrder.fulfillmentMode === 'pickup'
                      ? 'Preparing for Bakery Pickup'
                      : 'Scheduled for Local Courier'}
                  </h3>
                  <p className="mt-1 text-sm text-[#57534E]">
                    Window: <span className="font-medium text-[#1A1917]">{confirmedOrder.pickupWindow}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 bg-white border border-[#E6E2DA] rounded-xl space-y-4">
              <h4 className="text-xs font-medium text-[#57534E]">
                Receipt Summary
              </h4>

              <ul className="divide-y divide-[#F0EDE6] text-sm">
                {confirmedOrder.items.map((item) => (
                  <li key={item.cartItemId} className="py-2.5 flex justify-between gap-4">
                    <div>
                      <p className="font-medium text-[#1A1917]">
                        {item.quantity} × {item.name}
                      </p>
                      <p className="text-xs text-[#57534E]">{item.selectedOptionLabel}</p>
                      {item.note && (
                        <p className="text-xs text-[#57534E] italic">Note: {item.note}</p>
                      )}
                    </div>
                    <span className="tabular-nums font-medium text-[#1A1917] shrink-0">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="pt-3 border-t border-[#E6E2DA] space-y-1.5 text-sm">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${confirmedOrder.subtotal.toFixed(2)}</span>
                </div>
                {confirmedOrder.fulfillmentMode === 'courier' && (
                  <div className="flex justify-between text-[#57534E]">
                    <span>Bicycle Courier</span>
                    <span className="tabular-nums">
                      {confirmedOrder.deliveryFee === 0
                        ? 'Free'
                        : `$${confirmedOrder.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Estimated Tax</span>
                  <span className="tabular-nums">${confirmedOrder.tax.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-[#F0EDE6] flex justify-between font-semibold text-[#1A1917]">
                  <span>Total ({confirmedOrder.paymentMethod === 'counter' ? 'Pay at Counter' : 'Card on Pickup'})</span>
                  <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#F3F1EC] border border-[#E6E2DA] rounded-xl text-xs text-[#57534E] space-y-1">
              <p className="font-medium text-[#1A1917]">
                {confirmedOrder.customer.fullName} · {confirmedOrder.customer.phone}
              </p>
              {confirmedOrder.fulfillmentMode === 'pickup' ? (
                <p>Pickup counter: 418 Alder Street, Portland. Mention order #{confirmedOrder.orderNumber}.</p>
              ) : (
                <p>Delivering to: {confirmedOrder.customer.address}</p>
              )}
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full py-3 min-h-[44px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors cursor-pointer"
            >
              Return to Bakery Menu
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F3F1EC] border border-[#E6E2DA] flex items-center justify-center text-[#57534E]">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-xl font-medium text-[#1A1917]">
              Your order bag is empty
            </h3>
            <p className="mt-2 text-sm text-[#57534E] max-w-xs">
              Add freshly baked country loaves, laminated pastries, or midday focaccia from today&apos;s menu.
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        ) : step === 'bag' ? (
          <>
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <p className="text-xs font-medium text-[#57534E] mb-2">Fulfillment Method</p>
                <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#F3F1EC] rounded-lg border border-[#E6E2DA]">
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('pickup')}
                    className={`py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      fulfillmentMode === 'pickup'
                        ? 'bg-white text-[#1A1917] shadow-xs border border-[#E6E2DA]'
                        : 'text-[#57534E] hover:text-[#1A1917]'
                    }`}
                  >
                    Bakery Pickup · Free
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillmentMode('courier')}
                    className={`py-2 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                      fulfillmentMode === 'courier'
                        ? 'bg-white text-[#1A1917] shadow-xs border border-[#E6E2DA]'
                        : 'text-[#57534E] hover:text-[#1A1917]'
                    }`}
                  >
                    Local Courier · $4.50
                  </button>
                </div>

                {fulfillmentMode === 'courier' && (
                  <p className="mt-2 text-xs text-[#57534E] tabular-nums">
                    {amountToFreeDelivery > 0
                      ? `Add $${amountToFreeDelivery.toFixed(2)} more for free neighborhood courier delivery.`
                      : 'Your order qualifies for free neighborhood bicycle delivery.'}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pickup-window-select"
                  className="block text-xs font-medium text-[#57534E] mb-1.5"
                >
                  {fulfillmentMode === 'pickup' ? 'Select Pickup Window' : 'Select Delivery Window'}
                </label>
                <select
                  id="pickup-window-select"
                  value={pickupWindow}
                  onChange={(e) => setPickupWindow(e.target.value)}
                  className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] focus:outline-none focus:border-[#234235]"
                >
                  {PICKUP_WINDOWS.map((win) => (
                    <option key={win} value={win}>
                      {win}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3">
                <p className="text-xs font-medium text-[#57534E]">Items ({items.length})</p>
                <ul className="divide-y divide-[#E6E2DA] bg-white border border-[#E6E2DA] rounded-xl px-4">
                  {items.map((item) => (
                    <li key={item.cartItemId} className="py-4 flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium text-[#1A1917]">{item.name}</p>
                        <p className="mt-0.5 text-xs text-[#57534E]">{item.selectedOptionLabel}</p>
                        {item.note && (
                          <p className="mt-1 text-xs text-[#57534E] italic">Note: {item.note}</p>
                        )}
                        <div className="mt-3 flex items-center gap-3">
                          <div className="inline-flex items-center border border-[#D8D3C8] rounded-md bg-[#FAF9F6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                              aria-label={`Decrease ${item.name} quantity`}
                              className="p-1.5 text-[#57534E] hover:text-[#1A1917] cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-7 text-center text-xs font-medium tabular-nums text-[#1A1917]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                              aria-label={`Increase ${item.name} quantity`}
                              className="p-1.5 text-[#57534E] hover:text-[#1A1917] cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remove ${item.name}`}
                            className="p-1.5 text-[#78716C] hover:text-[#991B1B] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-[#1A1917] shrink-0">
                        ${(item.unitPrice * item.quantity).toFixed(2)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-6 bg-white border-t border-[#E6E2DA] space-y-4">
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between text-[#57534E]">
                  <span>Subtotal</span>
                  <span className="tabular-nums">${subtotal.toFixed(2)}</span>
                </div>
                {fulfillmentMode === 'courier' && (
                  <div className="flex justify-between text-[#57534E]">
                    <span>Bicycle Courier</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-[#57534E]">
                  <span>Estimated Tax (8.5%)</span>
                  <span className="tabular-nums">${tax.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-[#F0EDE6] flex justify-between text-base font-semibold text-[#1A1917]">
                  <span>Total</span>
                  <span className="tabular-nums">${total.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full py-3 min-h-[44px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors cursor-pointer"
              >
                Continue to Checkout
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={validateAndSubmit} className="flex-1 flex flex-col overflow-hidden">
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <div className="p-3.5 bg-[#F3F1EC] border border-[#E6E2DA] rounded-lg text-xs text-[#57534E]">
                <span className="font-medium text-[#1A1917]">
                  {fulfillmentMode === 'pickup' ? 'Bakery Pickup' : 'Local Courier'}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{pickupWindow}</span>
              </div>

              <div>
                <label htmlFor="cust-name" className="block text-xs font-medium text-[#1A1917] mb-1">
                  Full Name *
                </label>
                <input
                  id="cust-name"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                  placeholder="Elena Morales"
                  className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] focus:outline-none focus:border-[#234235]"
                />
                {formErrors.fullName && (
                  <p className="mt-1 text-xs text-[#991B1B]">{formErrors.fullName}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="cust-phone" className="block text-xs font-medium text-[#1A1917] mb-1">
                    Phone Number *
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    value={customer.phone}
                    onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                    placeholder="(503) 555-0148"
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] focus:outline-none focus:border-[#234235]"
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-xs text-[#991B1B]">{formErrors.phone}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="cust-email" className="block text-xs font-medium text-[#1A1917] mb-1">
                    Receipt Email *
                  </label>
                  <input
                    id="cust-email"
                    type="email"
                    value={customer.email}
                    onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] focus:outline-none focus:border-[#234235]"
                  />
                  {formErrors.email && (
                    <p className="mt-1 text-xs text-[#991B1B]">{formErrors.email}</p>
                  )}
                </div>
              </div>

              {fulfillmentMode === 'courier' && (
                <div>
                  <label htmlFor="cust-address" className="block text-xs font-medium text-[#1A1917] mb-1">
                    Delivery Street Address *
                  </label>
                  <input
                    id="cust-address"
                    type="text"
                    value={customer.address}
                    onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                    placeholder="742 NW Flanders St, Apt 3B"
                    className="w-full min-h-[40px] px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] focus:outline-none focus:border-[#234235]"
                  />
                  {formErrors.address && (
                    <p className="mt-1 text-xs text-[#991B1B]">{formErrors.address}</p>
                  )}
                </div>
              )}

              <div>
                <p className="text-xs font-medium text-[#1A1917] mb-2">Payment Preference</p>
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#D8D3C8] bg-white text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'counter'}
                      onChange={() => setPaymentMethod('counter')}
                      className="accent-[#234235]"
                    />
                    <span>
                      {fulfillmentMode === 'pickup'
                        ? 'Pay at Bakery Counter (Cash or Card)'
                        : 'Pay Courier on Delivery'}
                    </span>
                  </label>
                  <label className="flex items-center gap-2.5 p-3 rounded-lg border border-[#D8D3C8] bg-white text-sm cursor-pointer">
                    <input
                      type="radio"
                      name="payment-method"
                      checked={paymentMethod === 'card_pickup'}
                      onChange={() => setPaymentMethod('card_pickup')}
                      className="accent-[#234235]"
                    />
                    <span>Tap-to-Pay / Contactless on Arrival</span>
                  </label>
                </div>
              </div>

              <div>
                <label htmlFor="cust-note" className="block text-xs font-medium text-[#1A1917] mb-1">
                  Bakery / Gate Note (Optional)
                </label>
                <textarea
                  id="cust-note"
                  rows={2}
                  value={customer.orderNote}
                  onChange={(e) => setCustomer({ ...customer, orderNote: e.target.value })}
                  placeholder="Any slicing or arrival instructions..."
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] focus:outline-none focus:border-[#234235]"
                />
              </div>
            </div>

            <div className="p-6 bg-white border-t border-[#E6E2DA] space-y-3">
              <div className="flex justify-between text-base font-semibold text-[#1A1917]">
                <span>Order Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
              <button
                type="submit"
                className="w-full py-3 min-h-[44px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors cursor-pointer"
              >
                Confirm Bakery Order
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
