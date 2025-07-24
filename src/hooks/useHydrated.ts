import { useEffect, useState } from "react";
import { useChatStore } from "@/store/useChatStore";

type PersistHelpers = {
  persist?: {
    onHydrate?: (fn: () => void) => () => void;
    onFinishHydration?: (fn: () => void) => () => void;
    hasHydrated?: () => boolean;
  };
};

export function useHydrated() {
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    const persist = (useChatStore as PersistHelpers).persist;
    if (persist?.hasHydrated?.()) setHydrated(true);
    const unsub = persist?.onFinishHydration?.(() => setHydrated(true));
    return () => {
      if (unsub) unsub();
    };
  }, []);
  return hydrated;
}
