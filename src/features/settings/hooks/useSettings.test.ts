import { renderHook, act } from "@testing-library/react";
import { useSettings } from "./useSettings";
import { useSettingsStore } from "../store/useSettingsStore";

describe("useSettings", () => {
  beforeEach(() => {
    useSettingsStore.getState().setAiName("あい");
    useSettingsStore.getState().setUserName("ゆう君");
  });

  it("aiName, userNameが取得できる", () => {
    const { result } = renderHook(() => useSettings());
    expect(result.current.aiName).toBe("あい");
    expect(result.current.userName).toBe("ゆう君");
  });

  it("setAiName, setUserNameで値が変更できる", () => {
    const { result } = renderHook(() => useSettings());
    act(() => {
      result.current.setAiName("テストAI");
      result.current.setUserName("テストユーザー");
    });
    expect(result.current.aiName).toBe("テストAI");
    expect(result.current.userName).toBe("テストユーザー");
  });
});
