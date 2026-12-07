import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { OrderRecord } from '../types/bakery';

interface OrderHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: OrderRecord[];
}

export const OrderHistoryModal: React.FC<OrderHistoryModalProps> = ({
  isOpen,
  onClose,
  orders,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1917]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-history-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl shadow-xl overflow-hidden max-h-[85vh] flex flex-col">
        <div className="px-6 py-4 bg-white border-b border-[#E6E2DA] flex items-center justify-between">
          <h3 id="order-history-title" className="font-display text-xl font-medium text-[#1A1917]">
            Recent Bakery Orders
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close recent orders"
            className="p-2 rounded-lg text-[#57534E] hover:text-[#1A1917] hover:bg-[#F3F1EC] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {orders.map((order) => (
            <div
              key={order.orderNumber}
              className="p-5 bg-white border border-[#E6E2DA] rounded-xl space-y-3"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-[#234235]">
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Order #{order.orderNumber}</span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#1A1917]">
                    {order.fulfillmentMode === 'pickup' ? 'Bakery Pickup' : 'Local Courier'} ·{' '}
                    {order.pickupWindow}
                  </p>
                </div>
                <span className="text-sm font-semibold tabular-nums text-[#1A1917]">
                  ${order.total.toFixed(2)}
                </span>
              </div>

              <ul className="pt-2 border-t border-[#F0EDE6] space-y-1 text-xs text-[#57534E]">
                {order.items.map((item) => (
                  <li key={item.cartItemId} className="flex justify-between gap-2">
                    <span>
                      {item.quantity} × {item.name} ({item.selectedOptionLabel})
                    </span>
                    <span className="tabular-nums">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
