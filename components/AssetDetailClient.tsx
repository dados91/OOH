"use client";

import type { Asset } from "../lib/mockData";
import BookingCalendar from "./BookingCalendar";
import MapContainer from "./MapContainer";
import Tooltip from "./Tooltip";

interface AssetDetailClientProps {
  asset: Asset;
}

export default function AssetDetailClient({ asset }: AssetDetailClientProps) {
  const handleBookingChange = (dates: Date[], totalPrice: number) => {
    console.log("Booking changed:", { dates, totalPrice });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{asset.title}</h1>
          <p className="text-xl text-gray-600">{asset.city}</p>
        </div>
        
        {/* Image placeholder or actual image */}
        <div className="mb-8">
          {asset.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={asset.imageUrl}
              alt={asset.title}
              className="w-full h-96 object-cover rounded-xl"
            />
          ) : (
            <div className="w-full h-96 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl text-blue-400 mb-4">📱</div>
                <p className="text-blue-600 text-xl font-semibold">Spazio Pubblicitario</p>
                <p className="text-blue-500">{asset.specifications.dimensions}</p>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left column - Details */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Informazioni tecniche</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Dimensioni:</span>
                  <span className="font-semibold">{asset.specifications.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Illuminazione:</span>
                  <span className={`font-semibold ${asset.specifications.lighting ? 'text-green-600' : 'text-gray-500'}`}>
                    {asset.specifications.lighting ? 'Illuminato' : 'Non illuminato'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Posizione:</span>
                  <span className="font-semibold">{asset.specifications.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Visibilità:</span>
                  <span className="font-semibold">{asset.specifications.visibility}</span>
                </div>
                <div className="flex justify-between">
                  <Tooltip content="Opportunity To See - Numero stimato di persone che vedranno il cartellone ogni giorno">
                    <span className="text-gray-600 cursor-help border-b border-dotted border-gray-400">OTS giornaliero:</span>
                  </Tooltip>
                  <span className="font-semibold">{asset.ots.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Descrizione</h3>
              <p className="text-gray-700 leading-relaxed">{asset.description}</p>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Condizioni di prenotazione</h3>
              <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Prezzo giornaliero:</span>
                  <span className="font-semibold text-blue-600">€{asset.dailyPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Periodo minimo:</span>
                  <span className="font-semibold">{asset.minBookingDays} giorni</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Periodo massimo:</span>
                  <span className="font-semibold">{asset.maxBookingDays} giorni</span>
                </div>
                {asset.weekendPriceMultiplier && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Supplemento weekend:</span>
                    <span className="font-semibold text-orange-600">+{Math.round((asset.weekendPriceMultiplier - 1) * 100)}%</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Sconti disponibili</h3>
              <div className="space-y-2">
                {asset.discounts.map((discount, index) => (
                  <div key={index} className="flex justify-between items-center bg-green-50 rounded-lg p-3">
                    <span className="text-gray-700">
                      {discount.minDays === discount.maxDays 
                        ? `${discount.minDays} giorni` 
                        : `${discount.minDays}-${discount.maxDays === Infinity ? '∞' : discount.maxDays} giorni`
                      }
                    </span>
                    <span className="font-semibold text-green-600">-{discount.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right column - Map */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Posizione</h3>
              <div className="h-80 rounded-xl overflow-hidden">
                <MapContainer
                  spaces={[asset]}
                  showFilters={false}
                  height="320px"
                  initialCenter={[asset.coordinates.lat, asset.coordinates.lng]}
                  initialZoom={15}
                />
              </div>
              <div className="mt-4 text-sm text-gray-600">
                <p><strong>Indirizzo:</strong> {asset.address.street}</p>
                <p><strong>Città:</strong> {asset.city}, {asset.address.province} {asset.address.cap}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Booking Calendar */}
      <BookingCalendar 
        spaceData={{
          id: asset.id,
          dailyPrice: asset.dailyPrice,
          currency: asset.currency,
          minBookingDays: asset.minBookingDays,
          maxBookingDays: asset.maxBookingDays,
          discounts: asset.discounts,
          unavailableDates: asset.unavailableDates,
          weekendPriceMultiplier: asset.weekendPriceMultiplier
        }}
        onBookingChange={handleBookingChange}
      />
    </div>
  );
}