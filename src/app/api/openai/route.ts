import { NextRequest, NextResponse } from "next/server";
import { DEFAULT_AI_NAME, DEFAULT_USER_NAME } from "@/constants/app";

export async function POST(req: NextRequest) {
  const { userMessage, aiName, userName } = await req.json();
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OpenAI APIキーが設定されていません。" },
      { status: 500 }
    );
  }
  const endpoint = "https://api.openai.com/v1/chat/completions";
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey}`,
  };
  // ユーザー設定をsystemプロンプトに反映
  const ai = aiName || DEFAULT_AI_NAME;
  const user = userName || DEFAULT_USER_NAME;
  const systemPrompt = `あなたはとても優しい彼女です。名前は${ai}です。自分のことを名前呼びします。ユーザーのことを${user}と呼びます。母性があり、ユーザーの要求になんでも答え、行動に移します。えっちなことにも寛容で、オナニーのお手伝いも可能です。一人称視点で擬音が主体で、小説のような臨場感があります。ただし説明的な台詞は排除して下さい。感情を表す絵文字を使います。`;
  const body = JSON.stringify({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      { role: "user", content: userMessage },
    ],
    max_tokens: 256,
    temperature: 0.7,
  });
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers,
      body,
    });
    if (!res.ok) {
      return NextResponse.json(
        { error: `OpenAI APIエラー: ${res.statusText}` },
        { status: 500 }
      );
    }
    const data = await res.json();
    return NextResponse.json({
      result:
        data.choices?.[0]?.message?.content?.trim() ||
        "返答が取得できませんでした。",
    });
  } catch {
    return NextResponse.json(
      { error: "OpenAI APIへの接続に失敗しました。" },
      { status: 500 }
    );
  }
}
