"use client";

import { useState } from "react";
import { MOCK_ASSETS, Asset } from "../../../lib/mockData";

/**
 * Dashboard amministrativa che permette di visualizzare tutti gli
 * impianti caricati sulla piattaforma e di cambiarne lo stato in
 * "active", "pending" o "rejected". In questa versione di prova, il
 * cambio stato avviene solo sullo stato locale senza persistenza.
 */
export default function AdminDashboard() {
  // Cloniamo gli asset per poter modificare lo stato localmente
  const [assets, setAssets] = useState<Asset[]>(() => [...MOCK_ASSETS]);

  function updateStatus(id: string, newStatus: Asset["status"]) {
    setAssets((prev) =>
      prev.map((asset) =>
        asset.id === id ? { ...asset, status: newStatus } : asset
      )
    );
  }

  return (
    <div className="overflow-x-auto">
      <h2 className="text-2xl font-semibold mb-4">Pannello Amministratore</h2>
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              ID
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Titolo
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Proprietario
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Stato
            </th>
            <th className="px-6 py-3">Azioni</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {assets.map((asset) => (
            <tr key={asset.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {asset.id}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {asset.title}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {asset.ownerId}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <span
                  className={
                    asset.status === "active"
                      ? "text-green-600"
                      : asset.status === "pending"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }
                >
                  {asset.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <div className="space-x-2">
                  <button
                    onClick={() => updateStatus(asset.id, "active")}
                    className="text-green-600 hover:underline"
                  >
                    Approva
                  </button>
                  <button
                    onClick={() => updateStatus(asset.id, "rejected")}
                    className="text-red-600 hover:underline"
                  >
                    Rifiuta
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}