"use client";

import { useCallback, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { ExtendedFilters } from '../FiltersBar';

interface UseUrlFiltersReturn {
  updateFiltersInUrl: (filters: ExtendedFilters) => void;
  getFiltersFromUrl: () => Partial<ExtendedFilters>;
}

export function useUrlFilters(): UseUrlFiltersReturn {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Parse filters from URL parameters
  const getFiltersFromUrl = useCallback((): Partial<ExtendedFilters> => {
    const filters: Partial<ExtendedFilters> = {};

    // Parse type filter
    const types = searchParams.get('types');
    if (types) {
      filters.type = types.split(',').filter(Boolean);
    }

    // Parse budget filter
    const budgetMin = searchParams.get('budget_min');
    const budgetMax = searchParams.get('budget_max');
    if (budgetMin || budgetMax) {
      filters.budget = [
        budgetMin ? parseInt(budgetMin) : 0,
        budgetMax ? parseInt(budgetMax) : 10000
      ];
      filters.customBudget = {
        min: budgetMin || '',
        max: budgetMax || ''
      };
    }

    // Parse availability filter
    const availability = searchParams.get('availability');
    if (availability) {
      filters.availability = availability.split(',').filter(Boolean);
    }

    // Parse premium filter
    const premium = searchParams.get('premium');
    if (premium === 'true') {
      filters.premium = true;
    } else if (premium === 'false') {
      filters.premium = false;
    }

    // Parse availability period
    const availabilityPeriod = searchParams.get('period');
    if (availabilityPeriod) {
      filters.availabilityPeriod = availabilityPeriod;
    }

    // Parse date range
    const dateStart = searchParams.get('date_start');
    const dateEnd = searchParams.get('date_end');
    if (dateStart || dateEnd) {
      filters.dateRange = {
        start: dateStart || '',
        end: dateEnd || ''
      };
    }

    // Parse city filter
    const city = searchParams.get('city');
    if (city) {
      filters.city = city;
    }

    return filters;
  }, [searchParams]);

  // Update URL with current filters
  const updateFiltersInUrl = useCallback((filters: ExtendedFilters) => {
    const params = new URLSearchParams(searchParams.toString());

    // Clear existing filter parameters
    ['types', 'budget_min', 'budget_max', 'availability', 'premium', 'period', 'date_start', 'date_end', 'city'].forEach(key => {
      params.delete(key);
    });

    // Set type filters
    if (filters.type && filters.type.length > 0) {
      params.set('types', filters.type.join(','));
    }

    // Set budget filters
    if (filters.customBudget?.min) {
      params.set('budget_min', filters.customBudget.min);
    }
    if (filters.customBudget?.max) {
      params.set('budget_max', filters.customBudget.max);
    }
    // If no custom budget but budget range is not default, set it
    if (!filters.customBudget?.min && !filters.customBudget?.max) {
      if (filters.budget && (filters.budget[0] > 0 || filters.budget[1] < 10000)) {
        params.set('budget_min', filters.budget[0].toString());
        params.set('budget_max', filters.budget[1].toString());
      }
    }

    // Set availability filters
    if (filters.availability && filters.availability.length > 0) {
      params.set('availability', filters.availability.join(','));
    }

    // Set premium filter
    if (filters.premium !== null && filters.premium !== undefined) {
      params.set('premium', filters.premium.toString());
    }

    // Set availability period
    if (filters.availabilityPeriod) {
      params.set('period', filters.availabilityPeriod);
    }

    // Set date range
    if (filters.dateRange?.start) {
      params.set('date_start', filters.dateRange.start);
    }
    if (filters.dateRange?.end) {
      params.set('date_end', filters.dateRange.end);
    }

    // Set city filter
    if (filters.city) {
      params.set('city', filters.city);
    }

    // Update URL without page reload
    const newUrl = `${pathname}?${params.toString()}`;
    
    // Only update if URL actually changed to avoid unnecessary navigation
    if (newUrl !== `${pathname}?${searchParams.toString()}`) {
      router.replace(newUrl, { scroll: false });
    }
  }, [router, pathname, searchParams]);

  return {
    updateFiltersInUrl,
    getFiltersFromUrl
  };
}