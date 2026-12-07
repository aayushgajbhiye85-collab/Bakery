import React, { useMemo, useState } from 'react';
import { Check, Plus, Receipt, Search, SlidersHorizontal } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { DietaryFilter, MenuCategory, MenuItem } from '../types/bakery';
import { ItemVisual } from './ItemVisual';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
  recentlyAddedId: string | null;
  orderHistoryCount: number;
  onOpenOrderHistory: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onSelectItem,
  onQuickAdd,
  recentlyAddedId,
  orderHistoryCount,
  onOpenOrderHistory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [dietaryFilter, setDietaryFilter] = useState<DietaryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesDietary =
        dietaryFilter === 'All' ||
        (dietaryFilter === 'Vegan' && item.isVegan) ||
        (dietaryFilter === 'Nut-Free' && item.isNutFree);
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query) ||
        item.ingredients.toLowerCase().includes(query);
      return matchesCategory && matchesDietary && matchesQuery;
    });
  }, [selectedCategory, dietaryFilter, searchQuery]);

  return (
    <section id="menu" className="py-12 lg:py-16 border-b border-[#E6E2DA]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#57534E]">
              Baked Fresh Every Morning
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1A1917]">
              Daily Menu &amp; Online Ordering
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {orderHistoryCount > 0 && (
              <button
                type="button"
                onClick={onOpenOrderHistory}
                className="inline-flex items-center gap-2 px-3.5 py-2 min-h-[40px] rounded-lg border border-[#D8D3C8] bg-white text-xs font-medium text-[#1A1917] hover:border-[#1A1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Receipt className="w-3.5 h-3.5 text-[#234235]" aria-hidden="true" />
                <span>Your Orders ({orderHistoryCount})</span>
              </button>
            )}

            <div className="relative w-full sm:w-64">
              <Search
                className="w-4 h-4 text-[#57534E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search loaves, pastries..."
                aria-label="Search bakery menu"
                className="w-full min-h-[40px] pl-9 pr-3 py-2 text-sm bg-white border border-[#D8D3C8] rounded-lg text-[#1A1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#234235] focus:ring-1 focus:ring-[#234235]"
              />
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-[#E6E2DA]">
          <div
            role="tablist"
            aria-label="Menu categories"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3F1EC] rounded-lg border border-[#E6E2DA]"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 min-h-[36px] text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-[#1A1917] shadow-xs border border-[#E6E2DA]'
                      : 'text-[#57534E] hover:text-[#1A1917]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#57534E] shrink-0" aria-hidden="true" />
            <span className="text-xs text-[#57534E] mr-1">Dietary:</span>
            <div className="flex items-center gap-1 p-1 bg-[#F3F1EC] rounded-lg border border-[#E6E2DA]">
              {(['All', 'Vegan', 'Nut-Free'] as const).map((filter) => {
                const isActive = dietaryFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setDietaryFilter(filter)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-white text-[#1A1917] shadow-xs border border-[#E6E2DA]'
                        : 'text-[#57534E] hover:text-[#1A1917]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-16 text-center bg-white border border-[#E6E2DA] rounded-xl mt-8">
            <p className="font-display text-xl text-[#1A1917]">No baked goods match your filter</p>
            <p className="mt-2 text-sm text-[#57534E]">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setDietaryFilter('All');
                setSearchQuery('');
              }}
              className="mt-5 px-4 py-2 min-h-[40px] rounded-lg bg-[#234235] text-[#FAF9F6] text-sm font-medium hover:bg-[#1B3329] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredItems.map((item) => {
              const isJustAdded = recentlyAddedId === item.id;
              return (
                <article
                  key={item.id}
                  className="group flex flex-col bg-white border border-[#E6E2DA] rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#234235] cursor-pointer"
                    aria-label={`View details and options for ${item.name}`}
                  >
                    <ItemVisual
                      imageUrl={item.imageUrl}
                      artworkVariant={item.artworkVariant}
                      name={item.name}
                      className="w-full aspect-[4/3] border-b border-[#E6E2DA]"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#57534E]">
                        <span className="truncate">
                          {item.category}
                          <span aria-hidden="true"> · </span>
                          {item.bakeWindow}
                        </span>
                        {item.featuredTag && (
                          <span className="text-[#234235] font-medium shrink-0">
                            {item.featuredTag}
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex items-baseline justify-between gap-4">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="text-left font-display text-lg font-medium text-[#1A1917] group-hover:text-[#234235] transition-colors cursor-pointer"
                        >
                          {item.name}
                        </button>
                        <span className="text-[15px] font-semibold text-[#1A1917] tabular-nums shrink-0">
                          ${item.price.toFixed(2)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#57534E] line-clamp-2">
                        {item.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#F0EDE6] flex items-center justify-between gap-3">
                      <span className="text-xs text-[#57534E] truncate">
                        {item.weightOrSize}
                        {item.isVegan ? ' · Vegan' : ''}
                      </span>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onSelectItem(item)}
                          className="px-3 py-2 min-h-[38px] text-xs font-medium text-[#57534E] hover:text-[#1A1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Options
                        </button>
                        <button
                          type="button"
                          onClick={() => onQuickAdd(item)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#234235] ${
                            isJustAdded
                              ? 'bg-[#1B3329] text-[#FAF9F6]'
                              : 'bg-[#234235] text-[#FAF9F6] hover:bg-[#1B3329]'
                          }`}
                        >
                          {isJustAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Added</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Add to Bag</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
