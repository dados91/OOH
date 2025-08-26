import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Outdoor Ad Marketplace",
  description: "Trova e prenota spazi pubblicitari outdoor",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="it">
      <body>
        <header className="bg-indigo-600 text-white py-4 px-6 flex justify-between items-center">
          <Link href="/" className="text-xl font-semibold hover:text-yellow-300 transition-colors cursor-pointer">
            Outdoor Ad Marketplace
          </Link>
          <nav className="space-x-4">
            {/* Primary navigation links. The login and signup pages are kept
               simple and are not wired to a backend, but provide a consistent
               entry point into the application. */}
            <a href="/explore" className="hover:underline">Esplora</a>
            <a href="/login" className="hover:underline">Accedi</a>
            <a
              href="/signup"
              className="bg-white text-indigo-600 px-3 py-1 rounded-md hover:bg-gray-100"
            >
              Registrati
            </a>
            {/* Link rapidi alle dashboard. In una versione reale questi
               collegamenti verrebbero mostrati solo agli utenti con i
               permessi appropriati. */}
            <a href="/owner/dashboard" className="hover:underline">Proprietario</a>
            <a href="/admin/dashboard" className="hover:underline">Admin</a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}