"use client";

import { useState } from "react";
import AssetCard from "../../../components/AssetCard";
import { MOCK_ASSETS } from "../../../lib/mockData";

/**
 * Dashboard per i proprietari di impianti. Qui un proprietario può
 * visualizzare l'elenco dei propri impianti caricati nella piattaforma
 * e accedere a funzioni di gestione basilari. In questa versione
 * demo, filtriamo gli asset in base a un id di proprietario fisso
 * ('owner-1'). In un'applicazione reale, l'id verrebbe determinato
 * dall'utente autenticato.
 */
export default function OwnerDashboard() {
  const ownerId = "owner-1";
  const [assets] = useState(() => MOCK_ASSETS.filter((a) => a.ownerId === ownerId));

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">I miei impianti</h2>
      {assets.length === 0 ? (
        <p className="text-gray-600">
          Non hai ancora caricato impianti.{' '}
          <a href="/owner/new-asset" className="text-indigo-600 hover:underline">
            Aggiungi un nuovo impianto
          </a>
          .
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} />
          ))}
        </div>
      )}
      <div className="mt-6">
        <a
          href="/owner/new-asset"
          className="inline-block bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Aggiungi nuovo impianto
        </a>
      </div>
    </div>
  );
}