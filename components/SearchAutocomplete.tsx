"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MagnifyingGlassIcon, XMarkIcon, MapPinIcon, BuildingOfficeIcon, GlobeAmericasIcon } from '@heroicons/react/24/outline';

export interface SearchResult {
  place_id: string;
  type: 'city' | 'street' | 'postal_code' | 'area' | 'poi';
  title: string;
  subtitle: string;
  coordinates: { lat: number; lng: number };
  spacesCount?: number;
}

interface SearchAutocompleteProps {
  onLocationSelect: (location: SearchResult) => void;
  onClear: () => void;
  placeholder?: string;
  className?: string;
}

// Cache per risultati di ricerca (5 minuti)
const searchCache = new Map<string, SearchResult[]>();
const CACHE_DURATION = 5 * 60 * 1000;

// Debounce utility
function useDebounce<T extends any[]>(
  callback: (...args: T) => void,
  delay: number
) {
  const timeoutRef = useRef<NodeJS.Timeout>();
  
  return useCallback((...args: T) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    timeoutRef.current = setTimeout(() => callback(...args), delay);
  }, [callback, delay]);
}

// Geocoding con Nominatim OSM
async function searchPlaces(query: string): Promise<SearchResult[]> {
  if (query.length < 2) return [];

  // Controllo cache
  const cacheKey = query.toLowerCase();
  if (searchCache.has(cacheKey)) {
    return searchCache.get(cacheKey) || [];
  }

  try {
    const params = new URLSearchParams({
      q: query,
      format: 'json',
      addressdetails: '1',
      limit: '8',
      countrycodes: 'it',
      'accept-language': 'it'
    });

    const response = await fetch(
      `https://nominatim.openstreetmap.org/search?${params}`,
      {
        headers: {
          'User-Agent': 'OutdoorMarket/1.0',
          'Accept': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error('Geocoding API error');
    }

    const data = await response.json();
    
    const results: SearchResult[] = data.map((item: any) => {
      const { address, display_name, lat, lon, place_id } = item;
      
      // Determina il tipo di risultato
      let type: SearchResult['type'] = 'area';
      let title = '';
      let subtitle = '';
      
      if (address.city || address.town || address.village) {
        type = 'city';
        title = address.city || address.town || address.village;
        subtitle = address.state || address.region || 'Italia';
      } else if (address.postcode) {
        type = 'postal_code';
        title = address.postcode;
        subtitle = `${address.city || address.town || 'Città'}, ${address.state || 'Italia'}`;
      } else if (address.road) {
        type = 'street';
        const number = address.house_number ? ` ${address.house_number}` : '';
        title = `${address.road}${number}`;
        subtitle = `${address.city || address.town || 'Città'}, ${address.state || 'Italia'}`;
      } else if (address.tourism || address.amenity) {
        type = 'poi';
        title = address.tourism || address.amenity || display_name.split(',')[0];
        subtitle = `${address.city || address.town || 'Città'}, ${address.state || 'Italia'}`;
      } else {
        type = 'area';
        title = display_name.split(',')[0];
        subtitle = display_name.split(',').slice(1, 3).join(', ') || 'Italia';
      }

      // Simula il numero di spazi disponibili basato sul tipo di località
      let spacesCount = 0;
      if (type === 'city') spacesCount = Math.floor(Math.random() * 50) + 10;
      else if (type === 'street') spacesCount = Math.floor(Math.random() * 5) + 1;
      else if (type === 'postal_code') spacesCount = Math.floor(Math.random() * 20) + 5;
      else if (type === 'area') spacesCount = Math.floor(Math.random() * 15) + 3;
      else if (type === 'poi') spacesCount = Math.floor(Math.random() * 8) + 1;

      return {
        place_id: place_id.toString(),
        type,
        title,
        subtitle,
        coordinates: { lat: parseFloat(lat), lng: parseFloat(lon) },
        spacesCount
      };
    });

    // Salva in cache
    searchCache.set(cacheKey, results);
    setTimeout(() => searchCache.delete(cacheKey), CACHE_DURATION);

    return results;
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
}

// Reverse geocoding per geolocalizzazione
export async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json&accept-language=it`,
      {
        headers: {
          'User-Agent': 'OutdoorMarket/1.0'
        }
      }
    );

    const data = await response.json();
    const { address } = data;
    
    if (address.road && address.city) {
      return `${address.road}, ${address.city}`;
    } else if (address.city) {
      return address.city;
    } else {
      return data.display_name?.split(',').slice(0, 2).join(', ') || 'Posizione corrente';
    }
  } catch (error) {
    return 'Posizione corrente';
  }
}

// Icone per tipo di risultato
function getLocationIcon(type: SearchResult['type']) {
  const iconClass = "w-5 h-5 text-gray-500";
  
  switch (type) {
    case 'city':
      return <BuildingOfficeIcon className={iconClass} />;
    case 'street':
      return <MapPinIcon className={iconClass} />;
    case 'postal_code':
      return <GlobeAmericasIcon className={iconClass} />;
    case 'area':
      return <MapPinIcon className={iconClass} />;
    case 'poi':
      return <MapPinIcon className={iconClass} />;
    default:
      return <MapPinIcon className={iconClass} />;
  }
}

export default function SearchAutocomplete({
  onLocationSelect,
  onClear,
  placeholder = "Cerca città, CAP, via o zona...",
  className = ""
}: SearchAutocompleteProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounced search function
  const debouncedSearch = useDebounce(async (searchQuery: string) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }
    
    setLoading(true);
    try {
      const results = await searchPlaces(searchQuery);
      setSuggestions(results);
      setIsOpen(true);
    } catch (error) {
      console.error('Search error:', error);
      setSuggestions([]);
    } finally {
      setLoading(false);
    }
  }, 300);

  // Handle input change
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setSelectedIndex(-1);
    debouncedSearch(value);
  };

  // Handle suggestion selection
  const handleSuggestionClick = (suggestion: SearchResult) => {
    setQuery(`${suggestion.title}, ${suggestion.subtitle}`);
    setIsOpen(false);
    setSuggestions([]);
    setSelectedIndex(-1);
    onLocationSelect(suggestion);
  };

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen || suggestions.length === 0) return;
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : suggestions.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          handleSuggestionClick(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setIsOpen(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  // Handle clear
  const handleClear = () => {
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
    setSelectedIndex(-1);
    onClear();
    inputRef.current?.focus();
  };

  // Click outside handler
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node) &&
          inputRef.current && !inputRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setSelectedIndex(-1);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className={`relative w-full ${className}`}>
      {/* Input Field */}
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white shadow-sm"
          autoComplete="off"
        />
        
        {/* Search Icon */}
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          {loading ? (
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          ) : (
            <MagnifyingGlassIcon className="w-5 h-5 text-gray-400" />
          )}
        </div>
        
        {/* Clear Button */}
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded-full transition-colors"
            type="button"
          >
            <XMarkIcon className="w-4 h-4 text-gray-400 hover:text-gray-600" />
          </button>
        )}
      </div>
      
      {/* Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg max-h-64 overflow-y-auto"
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={`${suggestion.place_id}-${index}`}
              onClick={() => handleSuggestionClick(suggestion)}
              className={`px-4 py-3 cursor-pointer hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors ${
                index === selectedIndex ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center flex-1">
                  {/* Type Icon */}
                  <div className="mr-3 flex-shrink-0">
                    {getLocationIcon(suggestion.type)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {suggestion.title}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {suggestion.subtitle}
                    </p>
                  </div>
                </div>
                
                {/* Spaces Count */}
                {suggestion.spacesCount && suggestion.spacesCount > 0 && (
                  <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full whitespace-nowrap">
                    {suggestion.spacesCount} spazi
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}