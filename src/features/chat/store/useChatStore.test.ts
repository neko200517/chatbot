import { useChatStore } from "./useChatStore";

describe("useChatStore", () => {
  beforeEach(() => {
    useChatStore.getState().clearMessages();
  });

  it("初期メッセージが存在する", () => {
    const messages = useChatStore.getState().messages;
    expect(messages.length).toBe(1);
    expect(messages[0].message).toBe("こんにちは！ご用件をどうぞ。");
  });

  it("メッセージを追加できる", () => {
    useChatStore
      .getState()
      .addMessage({ message: "テスト", isUser: true, timestamp: Date.now() });
    const messages = useChatStore.getState().messages;
    expect(messages.length).toBe(2);
    expect(messages[1].message).toBe("テスト");
  });

  it("clearMessagesで初期化される", () => {
    useChatStore
      .getState()
      .addMessage({ message: "テスト", isUser: true, timestamp: Date.now() });
    useChatStore.getState().clearMessages();
    const messages = useChatStore.getState().messages;
    expect(messages.length).toBe(1);
    expect(messages[0].message).toBe("こんにちは！ご用件をどうぞ。");
  });
});
