// クライアント用: サーバーAPI経由でOpenAI返答を取得
export const getAIResponse = async (
  userMessage: string,
  aiName?: string,
  userName?: string
): Promise<string> => {
  try {
    const res = await fetch("/api/openai", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userMessage, aiName, userName }),
    });
    const data = await res.json();
    if (res.ok) {
      return data.result;
    } else {
      return data.error || "サーバーエラーが発生しました。";
    }
  } catch {
    return "サーバーへの接続に失敗しました。";
  }
};
