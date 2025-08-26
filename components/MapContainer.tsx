"use client";

import React, { useState, useEffect, useMemo } from 'react';
import dynamic from 'next/dynamic';
import SearchAutocomplete, { type SearchResult } from './SearchAutocomplete';
import GeolocationButton from './GeolocationButton';
import FiltersBar, { type ExtendedFilters } from './FiltersBar';
import { useUrlFilters } from './hooks/useUrlFilters';
import type { Asset } from '../lib/mockData';

// Dynamic import per evitare problemi SSR con Leaflet
const MapView = dynamic(() => import('./MapView'), { 
  ssr: false,
  loading: () => (
    <div className="h-96 w-full bg-gray-200 rounded-xl flex items-center justify-center animate-pulse">
      <div className="text-center">
        <div className="text-4xl text-gray-400 mb-2">🗺️</div>
        <p className="text-gray-500">Caricamento mappa...</p>
      </div>
    </div>
  )
});

// Backward compatibility - keep old interface but extend it
export interface MapFilters extends ExtendedFilters {}

interface MapContainerProps {
  spaces: Asset[];
  showFilters?: boolean;
  height?: string;
  initialCenter?: [number, number];
  initialZoom?: number;
  onSpaceSelect?: (space: Asset) => void;
}

const defaultFilters: MapFilters = {
  type: [],
  budget: [0, 10000], // Increased max to avoid filtering out expensive spaces by default
  size: [],
  availability: [],
  premium: null,
  city: '',
  customBudget: { min: '', max: '' },
  dateRange: { start: '', end: '' },
  availabilityPeriod: null
};

export default function MapContainer({ 
  spaces, 
  showFilters = true, 
  height = "500px",
  initialCenter = [41.9028, 12.4964], // Centro Italia
  initialZoom = 6,
  onSpaceSelect
}: MapContainerProps) {
  const { updateFiltersInUrl, getFiltersFromUrl } = useUrlFilters();
  const [filters, setFilters] = useState<MapFilters>(defaultFilters);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLocation, setSearchLocation] = useState<SearchResult | null>(null);
  const [isGeolocationEnabled, setIsGeolocationEnabled] = useState(false);
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [mapCenter, setMapCenter] = useState<[number, number]>(initialCenter);
  const [mapZoom, setMapZoom] = useState(initialZoom);

  // Initialize filters from URL on component mount
  useEffect(() => {
    const urlFilters = getFiltersFromUrl();
    if (Object.keys(urlFilters).length > 0) {
      setFilters(prev => ({ ...prev, ...urlFilters }));
    }
  }, [getFiltersFromUrl]);

  // Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  // Filtra gli spazi in base ai filtri attivi
  const filteredSpaces = useMemo(() => {
    return spaces.filter(space => {
      // Filtro per tipologia
      if (filters.type.length > 0 && !filters.type.includes(space.mapInfo.type)) {
        return false;
      }

      // Filtro per budget
      if (space.dailyPrice < filters.budget[0] || space.dailyPrice > filters.budget[1]) {
        return false;
      }

      // Filtro per disponibilità
      if (filters.availability.length > 0 && !filters.availability.includes(space.mapInfo.availability)) {
        return false;
      }

      // Filtro premium
      if (filters.premium !== null && space.mapInfo.isPremium !== filters.premium) {
        return false;
      }

      // Filtro città
      if (filters.city && !space.city.toLowerCase().includes(filters.city.toLowerCase())) {
        return false;
      }

      // Search query
      if (searchQuery && 
          !space.title.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !space.city.toLowerCase().includes(searchQuery.toLowerCase()) &&
          !space.address.street.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }

      // Location-based search (radius filter)
      if (searchLocation && searchLocation.coordinates) {
        const distance = calculateDistance(
          space.coordinates.lat, 
          space.coordinates.lng,
          searchLocation.coordinates.lat,
          searchLocation.coordinates.lng
        );
        // Filter within 5km radius
        if (distance > 5) {
          return false;
        }
      }

      // Date range filter - check if space is available during selected period
      if (filters.dateRange.start && filters.dateRange.end) {
        const startDate = new Date(filters.dateRange.start);
        const endDate = new Date(filters.dateRange.end);
        
        // Check if any unavailable dates overlap with selected range
        const hasConflict = space.unavailableDates.some(unavailableDate => {
          const unavailable = new Date(unavailableDate);
          return unavailable >= startDate && unavailable <= endDate;
        });
        
        if (hasConflict) {
          return false;
        }
      }

      return true;
    });
  }, [spaces, filters, searchQuery, searchLocation]);

  // Handle search location selection
  const handleLocationSelect = (location: SearchResult) => {
    setSearchLocation(location);
    setMapCenter([location.coordinates.lat, location.coordinates.lng]);
    setMapZoom(14);
    
    // Clear any existing user location if this is a search result
    if (location.type !== 'poi' || !location.title.includes('posizione')) {
      setUserLocation(null);
    }
  };

  // Handle geolocation
  const handleGeolocationFound = (location: SearchResult) => {
    setSearchLocation(location);
    setUserLocation([location.coordinates.lat, location.coordinates.lng]);
    setMapCenter([location.coordinates.lat, location.coordinates.lng]);
    setMapZoom(12);
  };

  // Handle search clear
  const handleSearchClear = () => {
    setSearchLocation(null);
    setUserLocation(null);
    setMapCenter(initialCenter);
    setMapZoom(initialZoom);
  };

  const clearFilters = () => {
    setFilters(defaultFilters);
    setSearchQuery('');
  };

  // Handle filters change from FiltersBar
  const handleFiltersChange = (newFilters: ExtendedFilters) => {
    setFilters(newFilters);
    updateFiltersInUrl(newFilters);
  };


  return (
    <div className="relative">
      {showFilters && (
        <div className="mb-6">
          {/* Enhanced Search Bar */}
          <div className="flex gap-4 mb-4">
            <SearchAutocomplete
              onLocationSelect={handleLocationSelect}
              onClear={handleSearchClear}
              placeholder="Cerca città, CAP, via o zona..."
              className="flex-1"
            />
            <GeolocationButton
              onLocationFound={handleGeolocationFound}
              className="whitespace-nowrap"
            />
          </div>

          {/* Search Results Info */}
          {searchLocation && (
            <div className="mb-4 p-3 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-blue-800">
                    🎯 Ricerca attiva: <span className="font-bold">{searchLocation.title}</span>
                  </p>
                  <p className="text-xs text-blue-600">
                    Mostra spazi entro 5km da {searchLocation.subtitle}
                  </p>
                </div>
                <button
                  onClick={handleSearchClear}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Cancella
                </button>
              </div>
            </div>
          )}

          {/* Enhanced Filters Bar */}
          <FiltersBar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            totalSpaces={filteredSpaces.length}
            searchLocation={searchLocation}
          />
        </div>
      )}

      {/* Map */}
      <div style={{ height }} className="w-full rounded-xl overflow-hidden shadow-lg">
        <MapView
          spaces={filteredSpaces}
          center={mapCenter}
          zoom={mapZoom}
          userLocation={userLocation}
          onSpaceSelect={onSpaceSelect}
        />
      </div>
    </div>
  );
}