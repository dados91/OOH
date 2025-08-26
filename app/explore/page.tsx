"use client";

import { useState } from "react";
import AssetCard from "../../components/AssetCard";
import MapContainer from "../../components/MapContainer";
import { MOCK_ASSETS } from "../../lib/mockData";
import type { Asset } from "../../lib/mockData";

export default function ExplorePage() {
  const [selectedSpace, setSelectedSpace] = useState<Asset | null>(null);
  const [viewMode, setViewMode] = useState<'map' | 'list' | 'both'>('both');

  const handleSpaceSelect = (space: Asset) => {
    setSelectedSpace(space);
    // Scroll to the selected space card if in both mode
    if (viewMode === 'both') {
      setTimeout(() => {
        const element = document.getElementById(`space-${space.id}`);
        element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 100);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Esplora gli spazi disponibili</h1>
          <p className="text-gray-600 mt-1">Trova il cartellone perfetto per la tua campagna</p>
        </div>
        
        {/* View mode toggle */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'map'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🗺️ Mappa
          </button>
          <button
            onClick={() => setViewMode('both')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'both'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🔀 Entrambi
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            📋 Lista
          </button>
        </div>
      </div>

      {/* Map View */}
      {(viewMode === 'map' || viewMode === 'both') && (
        <div className="mb-8">
          <MapContainer
            spaces={MOCK_ASSETS}
            showFilters={true}
            height={viewMode === 'map' ? '600px' : '400px'}
            onSpaceSelect={handleSpaceSelect}
          />
        </div>
      )}

      {/* List View */}
      {(viewMode === 'list' || viewMode === 'both') && (
        <div>
          {viewMode === 'both' && (
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">Tutti gli spazi</h2>
              {selectedSpace && (
                <div className="text-sm text-gray-600">
                  Spazio selezionato: <span className="font-medium">{selectedSpace.title}</span>
                </div>
              )}
            </div>
          )}
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_ASSETS.map((asset) => (
              <div
                key={asset.id}
                id={`space-${asset.id}`}
                className={`transition-all duration-300 ${
                  selectedSpace?.id === asset.id
                    ? 'ring-2 ring-blue-500 ring-offset-2 scale-[1.02]'
                    : ''
                }`}
              >
                <AssetCard asset={asset} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Empty state for no results */}
      {MOCK_ASSETS.length === 0 && (
        <div className="text-center py-16">
          <div className="text-4xl text-gray-300 mb-4">🔍</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Nessuno spazio trovato</h3>
          <p className="text-gray-600">Prova a modificare i filtri di ricerca</p>
        </div>
      )}
    </div>
  );
}