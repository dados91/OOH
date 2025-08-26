/**
 * Questo modulo contiene dati fittizi (mock) per gli impianti.
 * Viene utilizzato per popolare le pagine della demo senza la
 * necessità di un backend. Ogni asset ha un proprietario (ownerId)
 * che può essere usato per filtrare i dati nelle dashboard dedicate.
 */
export interface Asset {
  id: string;
  ownerId: string;
  title: string;
  city: string;
  price: number;
  ots: number; // traffico stimato giornaliero (opportunity to see)
  imageUrl?: string;
  status: "active" | "pending" | "rejected";
  description: string;
  // Booking calendar data
  dailyPrice: number;
  currency: string;
  minBookingDays: number;
  maxBookingDays: number;
  discounts: {
    minDays: number;
    maxDays: number;
    percentage: number;
  }[];
  unavailableDates: string[];
  weekendPriceMultiplier?: number;
  specifications: {
    dimensions: string;
    lighting: boolean;
    location: string;
    visibility: string;
  };
  // Map data
  coordinates: {
    lat: number;
    lng: number;
  };
  address: {
    street: string;
    city: string;
    province: string;
    cap: string;
  };
  mapInfo: {
    type: "cartellone" | "affissione" | "digitale" | "totem";
    size: string;
    trafficCount: number;
    isPremium: boolean;
    availability: "available" | "partial" | "unavailable";
  };
}

/**
 * Dati fittizi per alcuni impianti. In una applicazione reale questi
 * dati verrebbero recuperati da un database. Ogni asset include un
 * ownerId (id del proprietario), uno status (usato dalla
 * dashboard amministrativa) e una breve descrizione.
 */
export const MOCK_ASSETS: Asset[] = [
  {
    id: "1",
    ownerId: "owner-1",
    title: "Cartellone 6x3 Milano - Via Lorenteggio",
    city: "Milano",
    price: 800,
    ots: 32000,
    imageUrl: undefined,
    status: "active",
    description:
      "Impianto 6x3 illuminato situato in una via di forte passaggio veicolare. Ideale per brand locali e campagne nazionali.",
    dailyPrice: 27,
    currency: "EUR",
    minBookingDays: 7,
    maxBookingDays: 90,
    discounts: [
      { minDays: 7, maxDays: 13, percentage: 5 },
      { minDays: 14, maxDays: 29, percentage: 10 },
      { minDays: 30, maxDays: 90, percentage: 15 }
    ],
    unavailableDates: [
      "2025-09-15", "2025-09-16", "2025-09-17",
      "2025-10-05", "2025-10-06", "2025-10-20", "2025-10-21"
    ],
    weekendPriceMultiplier: 1.2,
    specifications: {
      dimensions: "6x3 metri",
      lighting: true,
      location: "Via Lorenteggio, Milano",
      visibility: "Ottima - strada ad alto traffico"
    },
    coordinates: {
      lat: 45.4554,
      lng: 9.1334
    },
    address: {
      street: "Via Lorenteggio 123",
      city: "Milano",
      province: "MI",
      cap: "20146"
    },
    mapInfo: {
      type: "cartellone",
      size: "6x3m",
      trafficCount: 32000,
      isPremium: false,
      availability: "available"
    }
  },
  {
    id: "2",
    ownerId: "owner-1",
    title: "Maxi affissione 12x3 Roma - Circonvallazione",
    city: "Roma",
    price: 1500,
    ots: 54000,
    imageUrl: undefined,
    status: "pending",
    description:
      "Maxi impianto 12x3 nei pressi del raccordo anulare. Elevata visibilità e traffico costante durante tutta la giornata.",
    dailyPrice: 50,
    currency: "EUR",
    minBookingDays: 14,
    maxBookingDays: 180,
    discounts: [
      { minDays: 14, maxDays: 29, percentage: 8 },
      { minDays: 30, maxDays: 59, percentage: 12 },
      { minDays: 60, maxDays: 180, percentage: 18 }
    ],
    unavailableDates: [
      "2025-08-28", "2025-08-29", "2025-08-30",
      "2025-09-10", "2025-09-11", "2025-09-12", "2025-09-13"
    ],
    weekendPriceMultiplier: 1.3,
    specifications: {
      dimensions: "12x3 metri",
      lighting: true,
      location: "Circonvallazione Ostiense, Roma",
      visibility: "Eccellente - raccordo anulare"
    },
    coordinates: {
      lat: 41.8563,
      lng: 12.4740
    },
    address: {
      street: "Circonvallazione Ostiense 45",
      city: "Roma",
      province: "RM",
      cap: "00154"
    },
    mapInfo: {
      type: "affissione",
      size: "12x3m",
      trafficCount: 54000,
      isPremium: true,
      availability: "partial"
    }
  },
  {
    id: "3",
    ownerId: "owner-2",
    title: "Impianto 4x3 Torino - Corso Francia",
    city: "Torino",
    price: 600,
    ots: 22000,
    imageUrl: undefined,
    status: "active",
    description:
      "Cartellone tradizionale posizionato all'ingresso del centro città. Ottimo per comunicazioni rivolte a un target urbano.",
    dailyPrice: 20,
    currency: "EUR",
    minBookingDays: 3,
    maxBookingDays: 60,
    discounts: [
      { minDays: 7, maxDays: 13, percentage: 5 },
      { minDays: 14, maxDays: 29, percentage: 10 },
      { minDays: 30, maxDays: 60, percentage: 15 }
    ],
    unavailableDates: [
      "2025-09-01", "2025-09-02", "2025-09-25", "2025-09-26"
    ],
    specifications: {
      dimensions: "4x3 metri",
      lighting: false,
      location: "Corso Francia, Torino",
      visibility: "Buona - ingresso centro città"
    },
    coordinates: {
      lat: 45.0803,
      lng: 7.6892
    },
    address: {
      street: "Corso Francia 234",
      city: "Torino",
      province: "TO",
      cap: "10143"
    },
    mapInfo: {
      type: "cartellone",
      size: "4x3m",
      trafficCount: 22000,
      isPremium: false,
      availability: "available"
    }
  },
];