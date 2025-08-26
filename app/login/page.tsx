"use client";

import { useState } from "react";

/**
 * Pagina di accesso per gli utenti. Questa pagina non esegue
 * realmente una procedura di autenticazione ma fornisce un form
 * semplificato che consente di inserire le proprie credenziali. Al
 * submit viene mostrato un messaggio di conferma per simulare
 * l'avvenuto accesso. In una versione futura si collegherà a un
 * provider di autenticazione.
 */
export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Simula un processo di login mostrando un messaggio. In un
    //'applicazione reale, qui verrebbe chiamata un'API di backend.
    setMessage(
      `Benvenuto, ${email || "utente"}! L'autenticazione è stata simulata.`
    );
    // Reset dei campi per dare l'idea di un form utilizzato.
    setEmail("");
    setPassword("");
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-indigo-700">Accedi</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-gray-700">
            Password
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          Entra
        </button>
      </form>
      {message && (
        <p className="mt-4 text-green-600 text-sm border border-green-200 bg-green-50 p-3 rounded">
          {message}
        </p>
      )}
      <p className="mt-4 text-sm text-gray-500">
        Non hai un account?{' '}
        <a href="/signup" className="text-indigo-600 hover:underline">
          Registrati
        </a>
      </p>
    </div>
  );
}