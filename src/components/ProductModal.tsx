import React, { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { ItemOption, MenuItem } from '../types/bakery';
import { ItemVisual } from './ItemVisual';

interface ProductModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, option: ItemOption, quantity: number, note: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  const [selectedOptionId, setSelectedOptionId] = useState<string>(
    item?.options[0]?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);
  const [note, setNote] = useState('');

  if (!item) return null;

  const activeOption =
    item.options.find((opt) => opt.id === selectedOptionId) ?? item.options[0];
  const unitPrice = Math.max(0.5, item.price + activeOption.priceDelta);
  const lineTotal = unitPrice * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddToCart(item, activeOption, quantity, note.trim());
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1917]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl bg-[#FAF9F6] border border-[#E6E2DA] rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E6E2DA] bg-white">
          <p className="text-xs text-[#57534E]">
            {item.category}
            <span aria-hidden="true"> · </span>
            {item.bakeWindow}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close item details"
            className="p-2 rounded-lg text-[#57534E] hover:text-[#1A1917] hover:bg-[#F3F1EC] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 bg-[#EFECE5] border-b md:border-b-0 md:border-r border-[#E6E2DA]">
            <ItemVisual
              imageUrl={item.imageUrl}
              artworkVariant={item.artworkVariant}
              name={item.name}
              className="w-full h-full min-h-[240px] aspect-[4/3] md:aspect-auto"
            />
          </div>

          <div className="md:col-span-7 p-6 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <h3
                  id="product-modal-title"
                  className="font-display text-2xl font-medium text-[#1A1917]"
                >
                  {item.name}
                </h3>
                <span className="text-lg font-semibold text-[#1A1917] tabular-nums shrink-0">
                  ${unitPrice.toFixed(2)}
                </span>
              </div>

              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {item.shortDescription}
              </p>

              <div className="mt-4 pt-4 border-t border-[#E6E2DA] space-y-1.5 text-xs text-[#57534E]">
                <p>
                  <span className="font-medium text-[#1A1917]">Ingredients: </span>
                  {item.ingredients}
                </p>
                <p>
                  <span className="font-medium text-[#1A1917]">Allergens: </span>
                  {item.allergens}
                  {item.isVegan ? ' · Suitable for Vegan diet' : ''}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-[#1A1917] mb-2">Select Format</p>
                <div className="space-y-2">
                  {item.options.map((opt) => {
                    const optionPrice = Math.max(0.5, item.price + opt.priceDelta);
                    const isSelected = activeOption.id === opt.id;
                    return (
                      <label
                        key={opt.id}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border text-sm cursor-pointer transition-colors ${
                          isSelected
                            ? 'border-[#234235] bg-white text-[#1A1917]'
                            : 'border-[#E6E2DA] bg-[#F3F1EC]/60 text-[#57534E] hover:border-[#C9C3B8]'
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <input
                            type="radio"
                            name="item-option"
                            checked={isSelected}
                            onChange={() => setSelectedOptionId(opt.id)}
                            className="accent-[#234235]"
                          />
                          <span className="font-medium">{opt.label}</span>
                        </span>
                        <span className="tabular-nums text-xs font-medium text-[#1A1917]">
                          ${optionPrice.toFixed(2)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                <label htmlFor="bakery-item-note" className="block text-xs font-medium text-[#1A1917] mb-1.5">
                  Special Instructions (Optional)
                </label>
                <input
                  id="bakery-item-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={90}
                  placeholder="e.g., Dark bake preferred, cut in half"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#234235]"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E6E2DA] flex items-center justify-between gap-4">
              <div className="inline-flex items-center border border-[#D8D3C8] rounded-lg bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-[#57534E] hover:text-[#1A1917] cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums text-[#1A1917]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2.5 text-[#57534E] hover:text-[#1A1917] cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="submit"
                className="flex-1 px-5 py-3 min-h-[44px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors tabular-nums cursor-pointer"
              >
                Add to Order · ${lineTotal.toFixed(2)}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
