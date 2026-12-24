'use client';

import React from 'react';
import {
  ArrowUpRight,
  Croissant,
  ShoppingBasket,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  CATALOG_PRODUCTS,
  DEPARTMENTS,
  formatXaf,
  type DepartmentId,
} from '@/lib/catalog';

interface DepartmentShowcaseProps {
  activeDepartment: DepartmentId | 'all';
  onSelectDepartment: (dept: DepartmentId) => void;
}

const DEPT_ICONS: Record<DepartmentId, React.ComponentType<{ className?: string }>> = {
  supermarket: ShoppingBasket,
  bakery: Croissant,
  restaurant: UtensilsCrossed,
  catering: Sparkles,
};

const DEPT_ACCENTS: Record<DepartmentId, string> = {
  supermarket: 'bg-[#EEF4F0] text-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-white',
  bakery: 'bg-[#FDF4E7] text-[#C87D2F] group-hover:bg-[#C87D2F] group-hover:text-white',
  restaurant: 'bg-[#EEF4F0] text-[#1B4332] group-hover:bg-[#1B4332] group-hover:text-white',
  catering: 'bg-[#FDF4E7] text-[#C87D2F] group-hover:bg-[#C87D2F] group-hover:text-white',
};

export function DepartmentShowcase({
  activeDepartment,
  onSelectDepartment,
}: DepartmentShowcaseProps) {
  return (
    <section
      id="departments"
      className="border-b border-[#D5E2DA]/80 bg-[#FAF8F4] py-14 sm:py-18"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#C87D2F] uppercase">
              Four Departments · One Kumba Destination
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-semibold tracking-tight text-[#1C1B19] sm:text-4xl">
              Everything fresh, stocked, and ready today.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#57534E]">
            Choose any department below to filter our live Sonac Street catalog
            and build one combined basket for delivery or store pickup.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DEPARTMENTS.map((dept) => {
            const Icon = DEPT_ICONS[dept.id];
            const count = CATALOG_PRODUCTS.filter(
              (p) => p.department === dept.id
            ).length;
            const isSelected = activeDepartment === dept.id;

            return (
              <button
                key={dept.id}
                type="button"
                onClick={() => onSelectDepartment(dept.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                  isSelected
                    ? 'border-[#1B4332] bg-[#EEF4F0]/75 ring-2 ring-[#1B4332]/15'
                    : 'border-[#D5E2DA] bg-white hover:border-[#1B4332]/50'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl transition-colors ${DEPT_ACCENTS[dept.id]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FAF8F4] px-2.5 py-1 text-[11px] font-semibold text-[#57534E] ring-1 ring-[#D5E2DA]">
                      {count} packs
                    </span>
                  </div>

                  <h3 className="font-editorial mt-4 text-xl font-semibold text-[#1C1B19]">
                    {dept.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#C87D2F] uppercase">
                    {dept.subtitle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                    {dept.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#D5E2DA]/70 pt-3.5 text-xs font-semibold text-[#1B4332]">
                  <span>From {formatXaf(dept.startingPriceXaf)}</span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                    Browse <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
