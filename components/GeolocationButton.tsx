"use client";

import React, { useState } from 'react';
import { MapPinIcon } from '@heroicons/react/24/outline';
import { reverseGeocode, type SearchResult } from './SearchAutocomplete';

interface GeolocationButtonProps {
  onLocationFound: (location: SearchResult) => void;
  className?: string;
  disabled?: boolean;
}

export default function GeolocationButton({ 
  onLocationFound, 
  className = "", 
  disabled = false 
}: GeolocationButtonProps) {
  const [loading, setLoading] = useState(false);

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocalizzazione non supportata dal browser');
      return;
    }
    
    setLoading(true);
    
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          
          // Reverse geocoding per ottenere indirizzo
          const address = await reverseGeocode(latitude, longitude);
          
          const locationResult: SearchResult = {
            place_id: `current-location-${Date.now()}`,
            title: address,
            subtitle: 'La tua posizione',
            coordinates: { lat: latitude, lng: longitude },
            type: 'poi',
            spacesCount: 0
          };
          
          onLocationFound(locationResult);
        } catch (error) {
          console.error('Reverse geocoding error:', error);
          
          // Fallback senza reverse geocoding
          const locationResult: SearchResult = {
            place_id: `current-location-${Date.now()}`,
            title: 'La mia posizione',
            subtitle: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            coordinates: { lat: latitude, lng: longitude },
            type: 'poi',
            spacesCount: 0
          };
          
          onLocationFound(locationResult);
        } finally {
          setLoading(false);
        }
      },
      (error) => {
        console.error('Geolocation error:', error);
        setLoading(false);
        
        let errorMessage = 'Impossibile ottenere la posizione.';
        
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Geolocalizzazione negata. Abilita la posizione nelle impostazioni del browser.';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Posizione non disponibile. Verifica la connessione GPS/internet.';
            break;
          case error.TIMEOUT:
            errorMessage = 'Timeout nella ricerca della posizione. Riprova.';
            break;
        }
        
        alert(errorMessage);
      },
      {
        timeout: 10000,
        enableHighAccuracy: true,
        maximumAge: 300000 // 5 minuti
      }
    );
  };

  return (
    <button
      onClick={handleGeolocation}
      disabled={loading || disabled}
      className={`inline-flex items-center px-4 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 ${className}`}
      type="button"
    >
      {loading ? (
        <>
          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
          Ricerca...
        </>
      ) : (
        <>
          <MapPinIcon className="w-5 h-5 mr-2" />
          La mia posizione
        </>
      )}
    </button>
  );
}