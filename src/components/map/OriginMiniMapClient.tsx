"use client";

import dynamic from "next/dynamic";

const OriginMiniMap = dynamic(
  () => import("@/components/map/OriginMiniMap").then((mod) => mod.OriginMiniMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[220px] w-full items-center justify-center rounded-sm border border-deep-coffee/20 bg-bg-subtle/70 text-xs text-ink-muted sm:h-[250px]">
        Loading regional map…
      </div>
    ),
  }
);

interface OriginMiniMapClientProps {
  name: string;
  lat: number;
  lon: number;
  province: string;
}

export function OriginMiniMapClient(props: OriginMiniMapClientProps) {
  return <OriginMiniMap {...props} />;
}
