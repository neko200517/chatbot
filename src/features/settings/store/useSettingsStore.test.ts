import { useSettingsStore } from "./useSettingsStore";

describe("useSettingsStore", () => {
  beforeEach(() => {
    useSettingsStore.getState().setAiName("あい");
    useSettingsStore.getState().setUserName("ゆう君");
  });

  it("初期値が正しい", () => {
    const { aiName, userName } = useSettingsStore.getState();
    expect(aiName).toBe("あい");
    expect(userName).toBe("ゆう君");
  });

  it("setAiNameでAI名を変更できる", () => {
    useSettingsStore.getState().setAiName("テストAI");
    expect(useSettingsStore.getState().aiName).toBe("テストAI");
  });

  it("setUserNameでユーザー名を変更できる", () => {
    useSettingsStore.getState().setUserName("テストユーザー");
    expect(useSettingsStore.getState().userName).toBe("テストユーザー");
  });
});
