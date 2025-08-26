import Link from 'next/link';
import { ChartBarIcon, MapPinIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import AssetCard from '../components/AssetCard';
import MapContainer from '../components/MapContainer';
import { MOCK_ASSETS } from '../lib/mockData';

export default function Home() {
  const activeAssets = MOCK_ASSETS.filter(asset => asset.status === 'active');
  const totalOts = MOCK_ASSETS.reduce((sum, asset) => sum + asset.ots, 0);

  return (
    <main className="bg-slate-50 text-slate-900">

      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-orange-500 py-24 px-6">
        <div className="max-w-6xl mx-auto text-center text-white">
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            Il <span className="text-yellow-300">Marketplace</span> dei Cartelloni<br />
            Pubblicitari
          </h1>
          <p className="max-w-4xl mx-auto text-2xl md:text-3xl mb-8 text-blue-100 font-light leading-relaxed">
            La prima piattaforma italiana che semplifica l'incontro<br />
            tra chi ha spazi pubblicitari e chi li cerca
          </p>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 mb-10 max-w-5xl mx-auto">
            <p className="text-xl md:text-2xl text-white/95 leading-relaxed">
              Basta perdere tempo con telefonate e email infinite.<br />
              <strong>Trova, confronta e prenota spazi pubblicitari in pochi click</strong>,<br />
              con trasparenza totale su prezzi, posizioni e performance.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/owner/new-asset" className="px-10 py-5 bg-yellow-400 text-gray-900 font-bold rounded-full text-xl hover:bg-yellow-300 transition-all duration-300 shadow-xl">
              🏢 Registra il Tuo Spazio Gratis
            </Link>
            <Link href="/explore" className="px-10 py-5 bg-white text-blue-600 font-bold rounded-full text-xl hover:bg-gray-100 transition-all duration-300 shadow-xl">
              🔍 Trova Spazi Disponibili
            </Link>
          </div>
        </div>
      </section>

      {/* LA PIATTAFORMA IN NUMERI */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">LA PIATTAFORMA IN NUMERI</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 text-center">
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">🎯 {activeAssets.length * 100}+</div>
              <p className="text-slate-600 text-lg">Spazi registrati</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">📍 35+</div>
              <p className="text-slate-600 text-lg">Città italiane</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">💼 200+</div>
              <p className="text-slate-600 text-lg">Aziende registrate</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">⭐ 4.8/5</div>
              <p className="text-slate-600 text-lg">Rating medio</p>
            </div>
            <div className="p-6">
              <div className="text-4xl font-bold text-blue-600 mb-2">🚀 -70%</div>
              <p className="text-slate-600 text-lg">Tempo di ricerca</p>
            </div>
          </div>
        </div>
      </section>

      {/* COME FUNZIONA */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Come Funziona</h2>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto">
              Una piattaforma, due soluzioni per rivoluzionare il mercato della pubblicità outdoor
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Per Proprietari di Spazi */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏢</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Per Proprietari</h3>
                <p className="text-gray-600 text-lg">Monetizza i tuoi spazi</p>
              </div>

              <div className="space-y-6 text-center">
                <div>
                  <h4 className="text-xl font-bold text-green-600 mb-3">📋 REGISTRA IL TUO SPAZIO</h4>
                  <ul className="text-gray-700 space-y-2 text-center list-none">
                    <li>• Carica foto e dettagli del tuo cartellone</li>
                    <li>• Inserisci posizione precisa e caratteristiche</li>
                    <li>• Configura prezzi e disponibilità calendario</li>
                    <li>• Aggiungi dati di traffico della zona</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-green-600 mb-3">💰 MONETIZZA L'INVENTARIO</h4>
                  <ul className="text-gray-700 space-y-2 text-center list-none">
                    <li>• Raggiungi migliaia di inserzionisti</li>
                    <li>• Ricevi richieste qualificate</li>
                    <li>• Gestisci prenotazioni sulla piattaforma</li>
                    <li>• Aumenta fatturato senza costi fissi</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-green-600 mb-3">📊 ANALYTICS E CONTROLLO</h4>
                  <ul className="text-gray-700 space-y-2 text-center list-none">
                    <li>• Dashboard completa performance</li>
                    <li>• Statistiche visualizzazioni e richieste</li>
                    <li>• Messaggistica integrata</li>
                    <li>• Calendario sempre aggiornato</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link href="/owner/new-asset" className="bg-green-600 text-white px-8 py-4 rounded-full font-bold hover:bg-green-700 transition-colors">
                  Registra Spazio Gratis
                </Link>
              </div>
            </div>

            {/* Per Inserzionisti e Agenzie */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-2">Per Inserzionisti</h3>
                <p className="text-gray-600 text-lg">Trova spazi perfetti</p>
              </div>

              <div className="space-y-6 text-center">
                <div>
                  <h4 className="text-xl font-bold text-blue-600 mb-3">🔍 TROVA LO SPAZIO PERFETTO</h4>
                  <ul className="text-gray-700 space-y-2 text-center list-none">
                    <li>• Cerca per città, budget, tipologia</li>
                    <li>• Visualizza su mappa interattiva</li>
                    <li>• Filtra per traffico e demografici</li>
                    <li>• Confronta prezzi in tempo reale</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-blue-600 mb-3">📍 TRASPARENZA TOTALE</h4>
                  <ul className="text-gray-700 space-y-2 text-center list-none">
                    <li>• Posizione esatta con Street View</li>
                    <li>• Dati reali di traffico</li>
                    <li>• Foto dettagliate e specifiche</li>
                    <li>• Prezzi chiari senza sorprese</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-bold text-blue-600 mb-3">⚡ PRENOTAZIONE SEMPLICE</h4>
                  <ul className="text-gray-700 space-y-2 text-center list-none">
                    <li>• Calendario dinamico date</li>
                    <li>• Calcolo automatico costi</li>
                    <li>• Preventivo in 30 secondi</li>
                    <li>• Comunicazione diretta</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 text-center">
                <Link href="/explore" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700 transition-colors">
                  Trova Spazi Ora
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEMA VS SOLUZIONE */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Il Problema che Risolviamo</h2>
            <p className="text-2xl text-gray-600 max-w-4xl mx-auto">
              Trasformiamo la complessità in semplicità, la perdita di tempo in efficienza
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* PRIMA - Problemi */}
            <div className="bg-red-50 rounded-3xl p-8 border-2 border-red-200">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">😤</span>
                </div>
                <h3 className="text-3xl font-bold text-red-800 mb-2">PRIMA della nostra piattaforma</h3>
                <p className="text-red-600">Un mercato frammentato e inefficiente</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">❌</span>
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Cartelloni vuoti per mancanza di visibilità</h4>
                    <p className="text-red-700 text-sm">I proprietari perdono fatturato perché gli inserzionisti non li trovano</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">❌</span>
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Ricerca spazi tramite telefonate infinite</h4>
                    <p className="text-red-700 text-sm">Giorni di chiamate senza avere visione completa delle opzioni disponibili</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">❌</span>
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Prezzi opachi e trattative lunghe</h4>
                    <p className="text-red-700 text-sm">Nessuna trasparenza sui costi reali, ogni trattativa è un'incognita</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">❌</span>
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Informazioni incomplete su traffico</h4>
                    <p className="text-red-700 text-sm">Dati di passaggio approssimativi o inesistenti per valutare ROI</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">❌</span>
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Gestione manuale di calendario</h4>
                    <p className="text-red-700 text-sm">Rischio overbooking e perdita di prenotazioni per disorganizzazione</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">❌</span>
                  <div>
                    <h4 className="font-bold text-red-800 mb-1">Nessun confronto tra opzioni</h4>
                    <p className="text-red-700 text-sm">Impossibile valutare alternative e scegliere la soluzione migliore</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="bg-red-100 rounded-2xl p-6">
                  <h4 className="text-2xl font-bold text-red-800 mb-2">RISULTATO:</h4>
                  <p className="text-red-700 text-lg font-semibold">
                    Inefficienza, perdite economiche e opportunità mancate per tutti
                  </p>
                </div>
              </div>
            </div>

            {/* DOPO - Soluzioni */}
            <div className="bg-green-50 rounded-3xl p-8 border-2 border-green-200">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-4xl">🚀</span>
                </div>
                <h3 className="text-3xl font-bold text-green-800 mb-2">CON la nostra piattaforma</h3>
                <p className="text-green-600">Un marketplace moderno ed efficiente</p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">✅</span>
                  <div>
                    <h4 className="font-bold text-green-800 mb-1">Inventario sempre visibile online 24/7</h4>
                    <p className="text-green-700 text-sm">Massima esposizione per ogni spazio, nessuna opportunità persa</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">✅</span>
                  <div>
                    <h4 className="font-bold text-green-800 mb-1">Ricerca avanzata con filtri intelligenti</h4>
                    <p className="text-green-700 text-sm">Trova lo spazio perfetto in 30 secondi invece che in giorni</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">✅</span>
                  <div>
                    <h4 className="font-bold text-green-800 mb-1">Prezzi trasparenti e calcolo automatico</h4>
                    <p className="text-green-700 text-sm">Costi chiari dall'inizio, sconti automatici per periodi lunghi</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">✅</span>
                  <div>
                    <h4 className="font-bold text-green-800 mb-1">Dati verificati su traffico e demographics</h4>
                    <p className="text-green-700 text-sm">Informazioni precise per calcolare ROI e targeting perfetto</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">✅</span>
                  <div>
                    <h4 className="font-bold text-green-800 mb-1">Calendario real-time e booking istantaneo</h4>
                    <p className="text-green-700 text-sm">Zero overbooking, prenotazioni confermate in tempo reale</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-xl p-4 shadow-sm">
                  <span className="text-2xl mt-1">✅</span>
                  <div>
                    <h4 className="font-bold text-green-800 mb-1">Confronto diretto tra centinaia di spazi</h4>
                    <p className="text-green-700 text-sm">Valuta tutte le opzioni su mappa e scegli la migliore</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 text-center">
                <div className="bg-green-100 rounded-2xl p-6">
                  <h4 className="text-2xl font-bold text-green-800 mb-2">RISULTATO:</h4>
                  <p className="text-green-700 text-lg font-semibold">
                    Efficienza massima, crescita dei ricavi e successo per tutti
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-8 text-white max-w-4xl mx-auto">
              <h3 className="text-3xl font-bold mb-4">⚡ La Differenza è Evidente</h3>
              <p className="text-xl mb-6">
                Unisciti alle centinaia di proprietari e inserzionisti che hanno già scelto l'efficienza
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/owner/new-asset" className="bg-white text-blue-600 px-8 py-4 rounded-full font-bold hover:bg-gray-100 transition-colors">
                  Inizia come Proprietario
                </Link>
                <Link href="/explore" className="bg-yellow-400 text-gray-900 px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition-colors">
                  Inizia come Inserzionista
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAPPA INTERATTIVA */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Trova spazi nella tua zona</h2>
            <p className="text-xl text-gray-600">
              Esplora la mappa interattiva per scoprire tutti gli spazi disponibili
            </p>
          </div>
          
          <MapContainer
            spaces={activeAssets}
            showFilters={true}
            height="500px"
            initialCenter={[41.9028, 12.4964]}
            initialZoom={6}
          />
          
          <div className="text-center mt-8">
            <Link href="/explore" className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-full hover:bg-blue-700 transition-colors text-lg">
              Esplora tutti gli spazi →
            </Link>
          </div>
        </div>
      </section>

      {/* SPAZI IN EVIDENZA */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-900">Spazi in evidenza</h2>
            <p className="text-xl text-gray-600">
              Scopri alcuni dei migliori spazi pubblicitari disponibili
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {activeAssets.map((asset) => (
              <AssetCard key={asset.id} asset={asset} />
            ))}
          </div>
          <div className="text-center">
            <Link href="/explore" className="px-8 py-3 bg-indigo-600 text-white font-semibold rounded-full hover:bg-indigo-700 transition-colors">
              Vedi tutti gli spazi
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIANZE */}
      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Cosa Dicono i Nostri Utenti</h2>
            <p className="text-2xl text-gray-600">Storie di successo reali dalla nostra community</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Testimonianza Proprietario */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-green-100 rounded-full -translate-y-2 translate-x-2 flex items-center justify-center">
                <span className="text-2xl">🏢</span>
              </div>
              
              <div className="mb-6">
                <div className="flex text-yellow-500 mb-4 text-2xl">
                  {"★".repeat(5)}
                </div>
                <blockquote className="text-gray-700 text-xl leading-relaxed italic">
                  "Grazie a questa piattaforma ho <strong>aumentato l'occupazione dei miei cartelloni del 40%</strong> in soli 3 mesi. Non immaginavo che fosse così semplice!"
                </blockquote>
              </div>
              
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-white text-xl">MR</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Marco Rossi</p>
                  <p className="text-gray-600">Proprietario spazi, Milano</p>
                  <p className="text-green-600 font-semibold text-sm">+40% occupazione</p>
                </div>
              </div>
            </div>

            {/* Testimonianza Marketing Manager */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 rounded-full -translate-y-2 translate-x-2 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              
              <div className="mb-6">
                <div className="flex text-yellow-500 mb-4 text-2xl">
                  {"★".repeat(5)}
                </div>
                <blockquote className="text-gray-700 text-xl leading-relaxed italic">
                  "Finalmente posso <strong>confrontare prezzi e posizioni senza perdere giornate al telefono</strong>. Semplicemente geniale!"
                </blockquote>
              </div>
              
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-white text-xl">LT</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Laura Testa</p>
                  <p className="text-gray-600">Marketing Manager</p>
                  <p className="text-blue-600 font-semibold text-sm">-70% tempo ricerca</p>
                </div>
              </div>
            </div>

            {/* Testimonianza Imprenditore */}
            <div className="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-100 rounded-full -translate-y-2 translate-x-2 flex items-center justify-center">
                <span className="text-2xl">👔</span>
              </div>
              
              <div className="mb-6">
                <div className="flex text-yellow-500 mb-4 text-2xl">
                  {"★".repeat(5)}
                </div>
                <blockquote className="text-gray-700 text-xl leading-relaxed italic">
                  "La <strong>geolocalizzazione precisa mi ha permesso di scegliere lo spazio perfetto</strong> per il mio target di clienti. ROI aumentato del 60%!"
                </blockquote>
              </div>
              
              <div className="flex items-center">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-purple-600 rounded-full flex items-center justify-center mr-4">
                  <span className="font-bold text-white text-xl">GM</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">Giuseppe Monti</p>
                  <p className="text-gray-600">Titolare catena negozi</p>
                  <p className="text-purple-600 font-semibold text-sm">+60% ROI campagne</p>
                </div>
              </div>
            </div>
          </div>

          {/* Case Study Aggiuntivo */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white max-w-4xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">🏆 Case Study di Successo</h3>
            <p className="text-xl mb-6">
              <strong>Agenzia Pubblicitaria Milanese:</strong> Ha ridotto i tempi di planning del 80% 
              e aumentato il portfolio clienti del 150% in 6 mesi grazie alla nostra piattaforma
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="bg-white/20 rounded-2xl p-4">
                <div className="text-3xl font-bold">-80%</div>
                <div className="text-sm">Tempo Planning</div>
              </div>
              <div className="bg-white/20 rounded-2xl p-4">
                <div className="text-3xl font-bold">+150%</div>
                <div className="text-sm">Portfolio Clienti</div>
              </div>
              <div className="bg-white/20 rounded-2xl p-4">
                <div className="text-3xl font-bold">6 Mesi</div>
                <div className="text-sm">Per i Risultati</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA FINALE */}
      <section id="contact" className="py-24 bg-gradient-to-r from-indigo-600 to-blue-600 text-white text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Pronto a iniziare?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Unisciti a centinaia di proprietari che stanno già monetizzando i loro spazi pubblicitari
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/owner/new-asset" className="px-8 py-4 bg-white text-indigo-600 font-semibold rounded-full text-lg hover:bg-gray-100 transition-colors">
              Inserisci il tuo spazio
            </Link>
            <Link href="/explore" className="px-8 py-4 bg-yellow-400 text-gray-900 font-semibold rounded-full text-lg hover:bg-yellow-300 transition-colors">
              Esplora gli spazi
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 text-sm text-gray-600">
        © 2025 OutdoorMarket · Realizzato con passione in Italia
      </footer>
    </main>
  );
}
