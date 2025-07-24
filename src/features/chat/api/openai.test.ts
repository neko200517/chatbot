import { getAIResponse } from "./openai";

global.fetch = jest.fn();

describe("getAIResponse", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("正常にAIの返答を取得できる", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ result: "AIの返答" }),
    });
    const res = await getAIResponse("テスト");
    expect(res).toBe("AIの返答");
  });

  it("APIエラー時はエラーメッセージまたは例外を返す", async () => {
    (fetch as jest.Mock).mockResolvedValueOnce({
      ok: false,
      statusText: "Internal Server Error",
    });
    const res = await getAIResponse("テスト");
    expect(res).toMatch(/サーバーへの接続に失敗しました。/);
  });
});
