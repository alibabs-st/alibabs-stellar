"use client";

import dynamic from "next/dynamic";

const LiveBackground = dynamic(
  () => import("@/components/LiveBackground").then((m) => m.LiveBackground),
  { ssr: false, loading: () => null }
);

export default function LiveBackgroundClient() {
  return <LiveBackground />;
}
