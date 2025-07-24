import { renderHook } from "@testing-library/react";
import { useHydrated } from "./useHydrated";

describe("useHydrated", () => {
  it("persist.hasHydratedがtrueならhydratedがtrueになる", () => {
    const store = {
      persist: {
        hasHydrated: () => true,
        onFinishHydration: jest.fn(),
      },
    };
    const { result } = renderHook(() => useHydrated(store));
    expect(result.current).toBe(true);
  });

  it("persist.hasHydratedがfalseならhydratedがfalseになる", () => {
    const store = {
      persist: {
        hasHydrated: () => false,
        onFinishHydration: jest.fn(),
      },
    };
    const { result } = renderHook(() => useHydrated(store));
    expect(result.current).toBe(false);
  });
});
