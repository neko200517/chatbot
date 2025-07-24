import { useEffect, useState } from "react";
import type { PersistHelpers } from "@/types/persist";

export function useHydrated<T = PersistHelpers>(store: T): boolean {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const persist = (store as unknown as PersistHelpers).persist;
    if (persist?.hasHydrated?.()) setHydrated(true);
    const unsub = persist?.onFinishHydration?.(() => setHydrated(true));
    return () => {
      if (unsub) unsub();
    };
  }, [store]);
  return hydrated;
}
