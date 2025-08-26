import Link from "next/link";
import type { Asset } from "../lib/mockData";
import Tooltip from "./Tooltip";

// L'interfaccia Asset è ora importata dal modulo mockData per garantire
// coerenza tra le varie parti dell'applicazione. Questo componente
// visualizza le informazioni principali di un impianto in forma di card.

export default function AssetCard({ asset }: { asset: Asset }) {
  return (
    <div className="bg-white rounded-lg shadow p-4 flex flex-col">
      {asset.imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={asset.imageUrl}
          alt={asset.title}
          className="h-40 w-full object-cover rounded"
        />
      ) : (
        <div className="h-40 w-full bg-gray-200 rounded flex items-center justify-center">
          <span className="text-gray-500">Nessuna immagine</span>
        </div>
      )}
      <div className="mt-2 flex-1">
        <h3 className="text-lg font-semibold leading-tight">{asset.title}</h3>
        <p className="text-sm text-gray-600">{asset.city}</p>
        <p className="text-sm text-gray-600 mt-1">
          <Tooltip content="Opportunity To See - Numero stimato di persone che vedranno il cartellone ogni giorno">
            <strong className="cursor-help border-b border-dotted border-gray-400">OTS:</strong>
          </Tooltip> {asset.ots.toLocaleString()} / giorno
        </p>
      </div>
      <div className="mt-2 flex justify-between items-center">
        <span className="font-bold text-indigo-600">€ {asset.price.toFixed(0)}/mese</span>
        <Link
          href={`/asset/${asset.id}`}
          className="bg-indigo-600 text-white px-3 py-1 rounded-md text-sm hover:bg-indigo-500"
        >
          Dettagli
        </Link>
      </div>
    </div>
  );
}