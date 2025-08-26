"use client";

import { useState } from "react";

/**
 * Pagina per aggiungere un nuovo impianto da parte del proprietario.
 * I campi compilati non vengono salvati ma viene mostrato un
 * messaggio di conferma per simulare l'inserimento. In futuro questa
 * pagina potrà inviare i dati a un'API e aggiornare la dashboard.
 */
export default function NewAssetPage() {
  const [title, setTitle] = useState("");
  const [city, setCity] = useState("");
  const [price, setPrice] = useState("");
  const [ots, setOts] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Semplice validazione dei campi obbligatori
    if (!title || !city || !price || !ots) {
      setMessage("Per favore compila tutti i campi obbligatori.");
      return;
    }
    setMessage(
      `Impianto "${title}" inserito con successo (operazione simulata). Torna alla dashboard per vederlo nell'elenco.`
    );
    // reset campi
    setTitle("");
    setCity("");
    setPrice("");
    setOts("");
    setDescription("");
  }

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-indigo-700">Nuovo impianto</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            Titolo / Nome impianto
          </label>
          <input
            id="title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="city" className="block text-sm font-medium text-gray-700">
            Città
          </label>
          <input
            id="city"
            type="text"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700">
            Prezzo mensile (€)
          </label>
          <input
            id="price"
            type="number"
            min="0"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="ots" className="block text-sm font-medium text-gray-700">
            OTS stimato (per giorno)
          </label>
          <input
            id="ots"
            type="number"
            min="0"
            required
            value={ots}
            onChange={(e) => setOts(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700">
            Descrizione
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
            rows={4}
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          Salva impianto
        </button>
      </form>
      {message && (
        <p className="mt-4 text-green-600 text-sm border border-green-200 bg-green-50 p-3 rounded">
          {message}
        </p>
      )}
    </div>
  );
}