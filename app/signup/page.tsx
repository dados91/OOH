"use client";

import { useState } from "react";

/**
 * Pagina di registrazione per nuovi utenti. L'utente può scegliere se
 * registrarsi come inserzionista (advertiser) o proprietario di
 * impianti (owner). I dati inseriti non vengono trasmessi a un
 * backend reale ma servono a simulare la creazione di un account.
 */
export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [role, setRole] = useState("advertiser");
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Verifica semplice sulla conferma della password.
    if (password !== confirmPassword) {
      setMessage("Le password non corrispondono. Riprova.");
      return;
    }
    setMessage(
      `Registrazione completata per ${email}. Ruolo selezionato: ${role}. (Operazione simulata)`
    );
    // Reset campi
    setEmail("");
    setPassword("");
    setConfirmPassword("");
    setRole("advertiser");
  }

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-indigo-700">Registrati</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700">
            Conferma Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:border-indigo-500 focus:ring-indigo-500"
          />
        </div>
        <div>
          <span className="block text-sm font-medium text-gray-700 mb-1">Ruolo</span>
          <label className="inline-flex items-center mr-4">
            <input
              type="radio"
              name="role"
              value="advertiser"
              checked={role === "advertiser"}
              onChange={() => setRole("advertiser")}
              className="text-indigo-600 focus:ring-indigo-500"
            />
            <span className="ml-2">Inserzionista</span>
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="role"
              value="owner"
              checked={role === "owner"}
              onChange={() => setRole("owner")}
              className="text-indigo-600 focus:ring-indigo-500"
            />
            <span className="ml-2">Proprietario</span>
          </label>
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700"
        >
          Crea account
        </button>
      </form>
      {message && (
        <p className="mt-4 text-green-600 text-sm border border-green-200 bg-green-50 p-3 rounded">
          {message}
        </p>
      )}
      <p className="mt-4 text-sm text-gray-500">
        Hai già un account?{' '}
        <a href="/login" className="text-indigo-600 hover:underline">
          Accedi
        </a>
      </p>
    </div>
  );
}