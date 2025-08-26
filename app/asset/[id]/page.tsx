import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MOCK_ASSETS } from "../../../lib/mockData";
import type { Asset } from "../../../lib/mockData";
import AssetDetailClient from "../../../components/AssetDetailClient";

// Converti l'array in una mappa per un accesso più rapido agli asset
// tramite id. In una app reale, questo verrebbe recuperato
// direttamente dal database o tramite API.
const assetMap: Record<string, Asset> = {};
for (const asset of MOCK_ASSETS) {
  assetMap[asset.id] = asset;
}

export async function generateStaticParams() {
  return MOCK_ASSETS.map((asset) => ({ id: asset.id }));
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const asset = assetMap[params.id];
  return {
    title: asset ? `${asset.title} | Outdoor Ad Marketplace` : "Spazio non trovato",
  };
}

export default function AssetDetailPage({ params }: { params: { id: string } }) {
  const asset = assetMap[params.id];
  if (!asset) {
    return notFound();
  }

  return <AssetDetailClient asset={asset} />;
}