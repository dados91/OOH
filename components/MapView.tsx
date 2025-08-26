"use client";

import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Asset } from '../lib/mockData';

// Fix per icone Leaflet in Next.js
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Icone personalizzate per i diversi stati
const createCustomIcon = (availability: string, isPremium: boolean) => {
  let color = '#3b82f6'; // Default blue
  
  switch (availability) {
    case 'available':
      color = '#10b981'; // Green
      break;
    case 'partial':
      color = '#f59e0b'; // Orange
      break;
    case 'unavailable':
      color = '#ef4444'; // Red
      break;
  }

  if (isPremium) {
    color = '#8b5cf6'; // Purple for premium
  }

  const iconHtml = `
    <div style="
      background-color: ${color};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 2px 4px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-size: 12px;
      font-weight: bold;
    ">
      ${isPremium ? '★' : '📱'}
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    className: 'custom-marker',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12]
  });
};

// Icona per la posizione dell'utente
const userLocationIcon = L.divIcon({
  html: `
    <div style="
      background-color: #3b82f6;
      width: 16px;
      height: 16px;
      border-radius: 50%;
      border: 3px solid white;
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
      animation: pulse 2s infinite;
    ">
    </div>
    <style>
      @keyframes pulse {
        0% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.7); }
        70% { box-shadow: 0 0 0 10px rgba(59, 130, 246, 0); }
        100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
      }
    </style>
  `,
  className: 'user-location-marker',
  iconSize: [16, 16],
  iconAnchor: [8, 8]
});

interface MapViewProps {
  spaces: Asset[];
  center: [number, number];
  zoom: number;
  userLocation?: [number, number] | null;
  onSpaceSelect?: (space: Asset) => void;
}

// Componente per aggiornare il centro della mappa
function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  
  React.useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  
  return null;
}

export default function MapView({ spaces, center, zoom, userLocation, onSpaceSelect }: MapViewProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('it-IT', {
      style: 'currency',
      currency: 'EUR',
      minimumFractionDigits: 0
    }).format(price);
  };

  const getAvailabilityLabel = (availability: string) => {
    switch (availability) {
      case 'available': return '🟢 Disponibile';
      case 'partial': return '🟠 Parzialmente occupato';
      case 'unavailable': return '🔴 Non disponibile';
      default: return availability;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'cartellone': return '📱 Cartellone';
      case 'affissione': return '📋 Affissione';
      case 'digitale': return '💻 Digitale';
      case 'totem': return '🗼 Totem';
      default: return type;
    }
  };

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height: '100%', width: '100%' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      <MapUpdater center={center} zoom={zoom} />
      
      {/* User location marker */}
      {userLocation && (
        <Marker 
          position={userLocation} 
          icon={userLocationIcon}
        >
          <Popup>
            <div className="text-center">
              <div className="font-semibold text-blue-600 mb-1">📍 La tua posizione</div>
              <div className="text-sm text-gray-600">Sei qui</div>
            </div>
          </Popup>
        </Marker>
      )}
      
      {/* Space markers */}
      {spaces.map(space => (
        <Marker
          key={space.id}
          position={[space.coordinates.lat, space.coordinates.lng]}
          icon={createCustomIcon(space.mapInfo.availability, space.mapInfo.isPremium)}
          eventHandlers={{
            click: () => onSpaceSelect?.(space)
          }}
        >
          <Popup maxWidth={300} minWidth={250}>
            <div className="space-popup">
              {/* Header */}
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg text-gray-900 leading-tight">
                    {space.title}
                  </h3>
                  <p className="text-sm text-gray-600">{space.address.street}</p>
                  <p className="text-sm text-gray-600">{space.city}, {space.address.province}</p>
                </div>
                {space.mapInfo.isPremium && (
                  <div className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-semibold">
                    ⭐ Premium
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-2 mb-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Tipologia:</span>
                  <span className="text-sm font-medium">{getTypeLabel(space.mapInfo.type)}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Dimensioni:</span>
                  <span className="text-sm font-medium">{space.mapInfo.size}</span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Illuminazione:</span>
                  <span className="text-sm font-medium">
                    {space.specifications.lighting ? '💡 Sì' : '🌑 No'}
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Traffico:</span>
                  <span className="text-sm font-medium">
                    ~{space.mapInfo.trafficCount.toLocaleString()}/giorno
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Disponibilità:</span>
                  <span className="text-sm font-medium">
                    {getAvailabilityLabel(space.mapInfo.availability)}
                  </span>
                </div>
              </div>

              {/* Price */}
              <div className="bg-blue-50 rounded-lg p-3 mb-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {formatPrice(space.dailyPrice)}/giorno
                  </div>
                  <div className="text-sm text-gray-600">
                    Da {space.minBookingDays} giorni
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <a
                  href={`/asset/${space.id}`}
                  className="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                >
                  Vedi Dettagli
                </a>
                <button className="px-3 py-2 text-gray-600 hover:text-red-500 transition-colors">
                  ❤️
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}