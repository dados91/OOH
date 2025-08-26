"use client";

import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronDownIcon, 
  XMarkIcon, 
  CurrencyEuroIcon, 
  CalendarDaysIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';
import { format, startOfMonth, endOfMonth, addMonths } from 'date-fns';
import { it } from 'date-fns/locale';

export interface ExtendedFilters {
  type: string[];
  budget: [number, number];
  size: string[];
  availability: string[];
  premium: boolean | null;
  city: string;
  customBudget: { min: string; max: string };
  dateRange: { start: string; end: string };
  availabilityPeriod: string | null;
}

interface FiltersBarProps {
  filters: ExtendedFilters;
  onFiltersChange: (filters: ExtendedFilters) => void;
  totalSpaces: number;
  searchLocation?: { title: string; subtitle: string } | null;
}

// Configurazione budget ranges
const budgetRanges = [
  { value: '0-50', label: '€0 - €50/giorno', min: 0, max: 50 },
  { value: '50-100', label: '€50 - €100/giorno', min: 50, max: 100 },
  { value: '100-200', label: '€100 - €200/giorno', min: 100, max: 200 },
  { value: '200-500', label: '€200 - €500/giorno', min: 200, max: 500 },
  { value: '500-1000', label: '€500 - €1000/giorno', min: 500, max: 1000 },
  { value: '1000+', label: '€1000+/giorno', min: 1000, max: 10000 }
];

// Configurazione periodi disponibilità
const availabilityPeriods = [
  {
    value: 'current-month',
    label: 'Questo mese',
    startDate: startOfMonth(new Date()),
    endDate: endOfMonth(new Date())
  },
  {
    value: 'next-month', 
    label: 'Prossimo mese',
    startDate: startOfMonth(addMonths(new Date(), 1)),
    endDate: endOfMonth(addMonths(new Date(), 1))
  },
  {
    value: 'next-3-months',
    label: 'Prossimi 3 mesi', 
    startDate: new Date(),
    endDate: endOfMonth(addMonths(new Date(), 3))
  }
];

export default function FiltersBar({ 
  filters, 
  onFiltersChange, 
  totalSpaces, 
  searchLocation 
}: FiltersBarProps) {
  const [showBudgetDropdown, setShowBudgetDropdown] = useState(false);
  const [showAvailabilityDropdown, setShowAvailabilityDropdown] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const budgetDropdownRef = useRef<HTMLDivElement>(null);
  const availabilityDropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (budgetDropdownRef.current && !budgetDropdownRef.current.contains(event.target as Node)) {
        setShowBudgetDropdown(false);
      }
      if (availabilityDropdownRef.current && !availabilityDropdownRef.current.contains(event.target as Node)) {
        setShowAvailabilityDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Update filters helper
  const updateFilters = (newFilters: Partial<ExtendedFilters>) => {
    onFiltersChange({ ...filters, ...newFilters });
  };

  // Toggle type filter
  const toggleTypeFilter = (type: string) => {
    const newTypes = filters.type.includes(type)
      ? filters.type.filter(t => t !== type)
      : [...filters.type, type];
    updateFilters({ type: newTypes });
  };

  // Toggle availability filter 
  const toggleAvailabilityFilter = (availability: string) => {
    const newAvailability = filters.availability.includes(availability)
      ? filters.availability.filter(a => a !== availability)
      : [...filters.availability, availability];
    updateFilters({ availability: newAvailability });
  };

  // Handle budget range selection
  const handleBudgetRangeSelect = (range: typeof budgetRanges[0]) => {
    updateFilters({ 
      budget: [range.min, range.max],
      customBudget: { min: '', max: '' }
    });
    setShowBudgetDropdown(false);
  };

  // Handle custom budget
  const handleCustomBudgetChange = (field: 'min' | 'max', value: string) => {
    const newCustomBudget = { ...filters.customBudget, [field]: value };
    const min = parseInt(newCustomBudget.min) || 0;
    const max = parseInt(newCustomBudget.max) || 10000;
    
    updateFilters({
      customBudget: newCustomBudget,
      budget: [min, max]
    });
  };

  // Handle availability period selection
  const handleAvailabilityPeriodSelect = (period: typeof availabilityPeriods[0]) => {
    updateFilters({
      availabilityPeriod: period.value,
      dateRange: { 
        start: format(period.startDate, 'yyyy-MM-dd'),
        end: format(period.endDate, 'yyyy-MM-dd')
      }
    });
    setShowAvailabilityDropdown(false);
  };

  // Handle custom date range
  const handleDateRangeChange = (field: 'start' | 'end', value: string) => {
    updateFilters({
      dateRange: { ...filters.dateRange, [field]: value },
      availabilityPeriod: null
    });
  };

  // Clear all filters
  const clearAllFilters = () => {
    updateFilters({
      type: [],
      budget: [0, 10000],
      availability: [],
      premium: null,
      customBudget: { min: '', max: '' },
      dateRange: { start: '', end: '' },
      availabilityPeriod: null
    });
  };

  // Calculate active filters count
  const activeFiltersCount = () => {
    let count = 0;
    if (filters.type.length > 0) count++;
    if (filters.budget[0] > 0 || filters.budget[1] < 2000) count++;
    if (filters.availability.length > 0) count++;
    if (filters.premium !== null) count++;
    if (filters.availabilityPeriod || filters.dateRange.start) count++;
    return count;
  };

  // Check if budget filter is active
  const isBudgetActive = () => {
    return filters.budget[0] > 0 || filters.budget[1] < 10000 || 
           filters.customBudget.min || filters.customBudget.max;
  };

  // Check if availability filter is active  
  const isAvailabilityActive = () => {
    return filters.availabilityPeriod || filters.dateRange.start || filters.dateRange.end;
  };

  // Get budget label
  const getBudgetLabel = () => {
    if (filters.customBudget.min || filters.customBudget.max) {
      const min = filters.customBudget.min || '0';
      const max = filters.customBudget.max || '∞';
      return `€${min} - €${max}`;
    }
    
    const range = budgetRanges.find(r => 
      r.min === filters.budget[0] && r.max === filters.budget[1]
    );
    return range ? range.label : `€${filters.budget[0]} - €${filters.budget[1]}`;
  };

  // Get availability label
  const getAvailabilityLabel = () => {
    if (filters.availabilityPeriod) {
      const period = availabilityPeriods.find(p => p.value === filters.availabilityPeriod);
      return period?.label || 'Periodo selezionato';
    }
    
    if (filters.dateRange.start && filters.dateRange.end) {
      return `${filters.dateRange.start} - ${filters.dateRange.end}`;
    }
    
    return 'Disponibilità';
  };

  return (
    <>
      {/* Desktop Filters */}
      <div className="bg-white border-b border-gray-200 p-4 space-y-4">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">Filtri rapidi:</span>
          </div>
          
          {/* Type Filters */}
          <div className="flex gap-2">
            {['cartellone', 'affissione', 'digitale', 'totem'].map(type => (
              <button
                key={type}
                onClick={() => toggleTypeFilter(type)}
                className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                  filters.type.includes(type)
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                }`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          {/* Separator */}
          <div className="h-6 w-px bg-gray-300 hidden sm:block" />

          {/* Budget Filter */}
          <div className="relative" ref={budgetDropdownRef}>
            <button
              onClick={() => setShowBudgetDropdown(!showBudgetDropdown)}
              className={`px-3 py-1.5 rounded-full border transition-colors flex items-center gap-1 text-sm ${
                isBudgetActive()
                  ? 'bg-green-600 text-white border-green-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-green-300'
              }`}
            >
              <CurrencyEuroIcon className="w-4 h-4" />
              Budget
              <ChevronDownIcon className="w-4 h-4" />
            </button>

            {showBudgetDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-3 min-w-64 z-20">
                <div className="space-y-2">
                  <p className="font-medium text-sm text-gray-700">Budget giornaliero:</p>
                  
                  {/* Predefined ranges */}
                  {budgetRanges.map((range) => (
                    <button
                      key={range.value}
                      onClick={() => handleBudgetRangeSelect(range)}
                      className={`w-full text-left px-3 py-2 rounded hover:bg-gray-50 text-sm transition-colors ${
                        filters.budget[0] === range.min && filters.budget[1] === range.max ? 
                        'bg-green-50 text-green-700 font-medium' : ''
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}

                  {/* Custom range */}
                  <div className="border-t pt-2 mt-2">
                    <p className="text-xs text-gray-600 mb-2">Range personalizzato:</p>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Min €"
                        value={filters.customBudget.min}
                        onChange={(e) => handleCustomBudgetChange('min', e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-green-500 focus:border-green-500"
                        min="0"
                      />
                      <span className="text-gray-400">-</span>
                      <input
                        type="number"
                        placeholder="Max €"
                        value={filters.customBudget.max}
                        onChange={(e) => handleCustomBudgetChange('max', e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-green-500 focus:border-green-500"
                        min="0"
                      />
                      <button
                        onClick={() => setShowBudgetDropdown(false)}
                        className="px-2 py-1 bg-green-500 text-white rounded text-xs hover:bg-green-600 transition-colors"
                      >
                        OK
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Availability Period Filter */}
          <div className="relative" ref={availabilityDropdownRef}>
            <button
              onClick={() => setShowAvailabilityDropdown(!showAvailabilityDropdown)}
              className={`px-3 py-1.5 rounded-full border transition-colors flex items-center gap-1 text-sm ${
                isAvailabilityActive()
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
              }`}
            >
              <CalendarDaysIcon className="w-4 h-4" />
              {getAvailabilityLabel()}
              <ChevronDownIcon className="w-4 h-4" />
            </button>

            {showAvailabilityDropdown && (
              <div className="absolute top-full left-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-3 min-w-64 z-20">
                <div className="space-y-2">
                  <p className="font-medium text-sm text-gray-700">Disponibile per:</p>
                  
                  {/* Predefined periods */}
                  {availabilityPeriods.map((period) => (
                    <button
                      key={period.value}
                      onClick={() => handleAvailabilityPeriodSelect(period)}
                      className={`w-full text-left px-3 py-2 rounded hover:bg-gray-50 text-sm transition-colors ${
                        filters.availabilityPeriod === period.value ? 
                        'bg-purple-50 text-purple-700 font-medium' : ''
                      }`}
                    >
                      {period.label}
                    </button>
                  ))}

                  {/* Custom date range */}
                  <div className="border-t pt-2 mt-2">
                    <p className="text-xs text-gray-600 mb-2">Date personalizzate:</p>
                    <div className="space-y-2">
                      <input
                        type="date"
                        value={filters.dateRange.start}
                        onChange={(e) => handleDateRangeChange('start', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                        min={format(new Date(), 'yyyy-MM-dd')}
                      />
                      <input
                        type="date"
                        value={filters.dateRange.end}
                        onChange={(e) => handleDateRangeChange('end', e.target.value)}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm focus:ring-1 focus:ring-purple-500 focus:border-purple-500"
                        min={filters.dateRange.start || format(new Date(), 'yyyy-MM-dd')}
                      />
                      <button
                        onClick={() => setShowAvailabilityDropdown(false)}
                        className="w-full px-2 py-1 bg-purple-500 text-white rounded text-xs hover:bg-purple-600 transition-colors"
                      >
                        Applica
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Separator */}
          <div className="h-6 w-px bg-gray-300 hidden sm:block" />

          {/* Status Filters */}
          <div className="flex gap-2">
            {[
              { key: 'available', label: 'Disponibile', color: 'green' },
              { key: 'partial', label: 'Parziale', color: 'orange' }
            ].map(({ key, label, color }) => (
              <button
                key={key}
                onClick={() => toggleAvailabilityFilter(key)}
                className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                  filters.availability.includes(key)
                    ? (color === 'green' ? 'bg-green-600 text-white border-green-600' : 'bg-orange-600 text-white border-orange-600')
                    : (color === 'green' ? 'bg-white text-gray-700 border-gray-300 hover:border-green-300' : 'bg-white text-gray-700 border-gray-300 hover:border-orange-300')
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Premium Filter */}
          <button
            onClick={() => updateFilters({ premium: filters.premium === true ? null : true })}
            className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
              filters.premium === true
                ? 'bg-yellow-600 text-white border-yellow-600'
                : 'bg-white text-gray-700 border-gray-300 hover:border-yellow-300'
            }`}
          >
            ⭐ Premium
          </button>

          {/* Clear All Filters */}
          {activeFiltersCount() > 0 && (
            <button
              onClick={clearAllFilters}
              className="px-3 py-1.5 text-sm text-red-600 hover:text-red-800 flex items-center gap-1 transition-colors"
            >
              <XMarkIcon className="w-4 h-4" />
              Cancella filtri ({activeFiltersCount()})
            </button>
          )}

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilters(true)}
            className="sm:hidden px-3 py-1.5 bg-gray-100 text-gray-700 rounded-full flex items-center gap-1 text-sm"
          >
            <FunnelIcon className="w-4 h-4" />
            Filtri ({activeFiltersCount()})
          </button>
        </div>

        {/* Results Summary */}
        <div className="text-sm text-gray-600 flex flex-wrap items-center gap-4">
          <span className="font-medium">{totalSpaces} spazi trovati</span>
          
          {searchLocation && (
            <span>• Zona: {searchLocation.title}</span>
          )}
          
          {filters.type.length > 0 && (
            <span>• Tipologia: {filters.type.join(', ')}</span>
          )}
          
          {isBudgetActive() && (
            <span>• Budget: {getBudgetLabel()}</span>
          )}
          
          {isAvailabilityActive() && (
            <span>• Periodo: {getAvailabilityLabel()}</span>
          )}

          {filters.availability.length > 0 && (
            <span>• Stato: {filters.availability.join(', ')}</span>
          )}

          {filters.premium && (
            <span>• Solo Premium</span>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 sm:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-50" onClick={() => setShowMobileFilters(false)} />
          <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-lg max-h-[80vh] overflow-y-auto">
            <div className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Filtri</h3>
                <button onClick={() => setShowMobileFilters(false)} className="p-2">
                  <XMarkIcon className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Filter Content - Simplified version */}
              <div className="space-y-4">
                {/* Types */}
                <div>
                  <p className="font-medium text-sm text-gray-700 mb-2">Tipologia:</p>
                  <div className="flex flex-wrap gap-2">
                    {['cartellone', 'affissione', 'digitale', 'totem'].map(type => (
                      <button
                        key={type}
                        onClick={() => toggleTypeFilter(type)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                          filters.type.includes(type)
                            ? 'bg-blue-600 text-white border-blue-600'
                            : 'bg-white text-gray-700 border-gray-300'
                        }`}
                      >
                        {type.charAt(0).toUpperCase() + type.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Status */}
                <div>
                  <p className="font-medium text-sm text-gray-700 mb-2">Disponibilità:</p>
                  <div className="flex gap-2">
                    {[
                      { key: 'available', label: 'Disponibile', color: 'green' },
                      { key: 'partial', label: 'Parziale', color: 'orange' }
                    ].map(({ key, label, color }) => (
                      <button
                        key={key}
                        onClick={() => toggleAvailabilityFilter(key)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                          filters.availability.includes(key)
                            ? (color === 'green' ? 'bg-green-600 text-white border-green-600' : 'bg-orange-600 text-white border-orange-600')
                            : 'bg-white text-gray-700 border-gray-300'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mobile Actions */}
              <div className="flex gap-2 pt-4 border-t mt-4">
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 py-3 bg-blue-500 text-white rounded-lg font-medium"
                >
                  Applica Filtri
                </button>
                <button
                  onClick={() => {
                    clearAllFilters();
                    setShowMobileFilters(false);
                  }}
                  className="px-4 py-3 border border-gray-300 rounded-lg font-medium"
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}