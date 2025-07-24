import { renderHook, act } from "@testing-library/react";
import { useOpenAIChat } from "./useOpenAIChat";

global.fetch = jest.fn();

describe("useOpenAIChat", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("API呼び出し成功時に返答が返る", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ result: "AIの返答" }),
    });
    const { result } = renderHook(() => useOpenAIChat());
    let aiResponse = "";
    await act(async () => {
      aiResponse = await result.current.sendMessage("テスト");
    });
    expect(aiResponse).toBe("AIの返答");
  });

  it("APIエラー時にエラーメッセージが返る", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      statusText: "Internal Server Error",
    });
    const { result } = renderHook(() => useOpenAIChat());
    let aiResponse = "";
    await act(async () => {
      aiResponse = await result.current.sendMessage("テスト");
    });
    expect(aiResponse).toMatch(
      /OpenAI APIエラー|サーバーへの接続に失敗しました。/
    );
  });
});
