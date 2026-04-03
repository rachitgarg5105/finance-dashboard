"use client";

import { useEffect, useState } from "react";

/** True after mount — use so Recharts only runs in the browser (avoids SSR + bad dynamic chunks). */
export function useIsClient(): boolean {
  const [client, setClient] = useState(false);
  useEffect(() => {
    setClient(true);
  }, []);
  return client;
}
