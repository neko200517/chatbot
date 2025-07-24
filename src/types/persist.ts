export type PersistHelpers = {
  persist?: {
    onHydrate?: (fn: () => void) => () => void;
    onFinishHydration?: (fn: () => void) => () => void;
    hasHydrated?: () => boolean;
  };
};
