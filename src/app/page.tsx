"use client";
import React, { useState, useEffect } from "react";
import ChatList from "@/components/ChatList";
import ChatInput from "@/components/ChatInput";
import { useChatStore } from "@/store/useChatStore";
import { useOpenAIChat } from "@/hooks/useOpenAIChat";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type PersistHelpers = {
  persist?: {
    onHydrate?: (fn: () => void) => () => void;
    onFinishHydration?: (fn: () => void) => () => void;
    hasHydrated?: () => boolean;
  };
};

export default function ChatPage() {
  const messages = useChatStore((state) => state.messages);
  const addMessage = useChatStore((state) => state.addMessage);
  const clearMessages = useChatStore((state) => state.clearMessages);
  const [hydrated, setHydrated] = useState(false);
  const { sendMessage, loading } = useOpenAIChat();
  const aiName = useChatStore((state) => state.aiName);
  const userName = useChatStore((state) => state.userName);
  const setAiName = useChatStore((state) => state.setAiName);
  const setUserName = useChatStore((state) => state.setUserName);
  const [aiNameInput, setAiNameInput] = useState(aiName);
  const [userNameInput, setUserNameInput] = useState(userName);

  useEffect(() => {
    setAiNameInput(aiName);
  }, [aiName]);
  useEffect(() => {
    setUserNameInput(userName);
  }, [userName]);

  // Zustand persistのhydration検知
  useEffect(() => {
    const persist = (useChatStore as PersistHelpers).persist;
    if (persist?.hasHydrated?.()) setHydrated(true);
    const unsub = persist?.onFinishHydration?.(() => setHydrated(true));
    return () => {
      if (unsub) unsub();
    };
  }, []);

  const handleSend = async (msg: string) => {
    addMessage({ message: msg, isUser: true, timestamp: Date.now() });
    try {
      const aiMsg = await sendMessage(msg);
      addMessage({ message: aiMsg, isUser: false, timestamp: Date.now() });
    } catch {
      addMessage({
        message: "エラーが発生しました。",
        isUser: false,
        timestamp: Date.now(),
      });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#4CC764]">
      {/* PC: スマホ実機風の枠、スマホ: チャットウィンドウのみ全画面 */}
      <div className="relative flex items-center justify-center p-4 sm:p-4">
        {/* PC表示: スマホ枠＋ウィンドウ */}
        <div className="hidden sm:relative sm:flex sm:h-[760px] sm:w-[370px] sm:flex-col sm:items-center sm:rounded-[2.5rem] sm:border-4 sm:border-[#d1d5db] sm:bg-[#e5e5e5] sm:shadow-2xl">
          {/* スピーカー */}
          <div className="absolute top-3 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-gray-400 opacity-60" />
          {/* チャットウィンドウ本体 */}
          <div className="absolute top-8 right-4 bottom-8 left-4 flex flex-col overflow-hidden rounded-2xl bg-white">
            <header className="flex items-center justify-between rounded-t-2xl bg-[#06C755] px-4 py-3 text-center text-lg font-bold text-white">
              <span className="font-bold">チャットボット</span>
              <div className="flex gap-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button
                      className="rounded border border-white bg-[#06C755] px-2 py-1 text-xs text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:outline-none"
                      aria-label="設定"
                    >
                      設定
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>ユーザー設定</DialogTitle>
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        setAiName(aiNameInput);
                        setUserName(userNameInput);
                        // DialogCloseで閉じる
                      }}
                    >
                      <div className="mb-3">
                        <label className="mb-1 block text-sm font-medium">
                          AIの名前
                        </label>
                        <Input
                          className="mb-1 w-full rounded border px-3 py-2"
                          value={aiNameInput}
                          onChange={(e) => setAiNameInput(e.target.value)}
                          placeholder="AIの名前"
                        />
                      </div>
                      <div className="mb-3">
                        <label className="mb-1 block text-sm font-medium">
                          ユーザーの名前
                        </label>
                        <Input
                          className="mb-1 w-full rounded border px-3 py-2"
                          value={userNameInput}
                          onChange={(e) => setUserNameInput(e.target.value)}
                          placeholder="ユーザーの名前"
                        />
                      </div>
                      <DialogFooter>
                        <DialogClose asChild>
                          <Button
                            type="button"
                            variant="secondary"
                            className="rounded bg-gray-200 px-4 py-2"
                          >
                            キャンセル
                          </Button>
                        </DialogClose>
                        <DialogClose asChild>
                          <Button
                            type="submit"
                            className="rounded bg-[#06C755] px-4 py-2 text-white"
                          >
                            保存
                          </Button>
                        </DialogClose>
                      </DialogFooter>
                    </form>
                  </DialogContent>
                </Dialog>
                <Button
                  className="ml-2 rounded border border-white bg-[#06C755] px-2 py-1 text-xs text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:outline-none"
                  onClick={clearMessages}
                  disabled={loading}
                  aria-label="履歴クリア"
                >
                  履歴クリア
                </Button>
              </div>
            </header>
            {hydrated ? (
              <>
                <ChatList messages={messages} />
                <div className="border-t bg-white p-3">
                  <ChatInput onSend={handleSend} disabled={loading} />
                </div>
              </>
            ) : (
              <div className="flex h-full flex-1 flex-col items-center justify-center">
                <div className="mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#06C755]" />
                <span className="text-[#06C755]">会話履歴を復元中...</span>
              </div>
            )}
          </div>
          {/* ホームバー */}
          <div className="absolute bottom-3 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-gray-400 opacity-60" />
        </div>
        {/* スマホ表示: チャットウィンドウのみ全画面 */}
        <div className="fixed inset-0 flex flex-col bg-white sm:hidden">
          <header className="flex items-center justify-between bg-[#06C755] px-4 py-3 text-center text-lg font-bold text-white">
            <span className="font-bold">チャットボット</span>
            <div className="flex gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    className="rounded border border-white bg-[#06C755] px-2 py-1 text-xs text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:outline-none"
                    aria-label="設定"
                  >
                    設定
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>ユーザー設定</DialogTitle>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setAiName(aiNameInput);
                      setUserName(userNameInput);
                      // DialogCloseで閉じる
                    }}
                  >
                    <div className="mb-3">
                      <label className="mb-1 block text-sm font-medium">
                        AIの名前
                      </label>
                      <Input
                        className="mb-1 w-full rounded border px-3 py-2"
                        value={aiNameInput}
                        onChange={(e) => setAiNameInput(e.target.value)}
                        placeholder="AIの名前"
                      />
                    </div>
                    <div className="mb-3">
                      <label className="mb-1 block text-sm font-medium">
                        ユーザーの名前
                      </label>
                      <Input
                        className="mb-1 w-full rounded border px-3 py-2"
                        value={userNameInput}
                        onChange={(e) => setUserNameInput(e.target.value)}
                        placeholder="ユーザーの名前"
                      />
                    </div>
                    <DialogFooter>
                      <DialogClose asChild>
                        <Button
                          type="button"
                          variant="secondary"
                          className="rounded bg-gray-200 px-4 py-2"
                        >
                          キャンセル
                        </Button>
                      </DialogClose>
                      <DialogClose asChild>
                        <Button
                          type="submit"
                          className="rounded bg-[#06C755] px-4 py-2 text-white"
                        >
                          保存
                        </Button>
                      </DialogClose>
                    </DialogFooter>
                  </form>
                </DialogContent>
              </Dialog>
              <Button
                className="ml-2 rounded border border-white bg-[#06C755] px-2 py-1 text-xs text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:outline-none"
                onClick={clearMessages}
                disabled={loading}
                aria-label="履歴クリア"
              >
                履歴クリア
              </Button>
            </div>
          </header>
          {hydrated ? (
            <>
              <ChatList messages={messages} />
              <div className="border-t bg-white p-3">
                <ChatInput onSend={handleSend} disabled={loading} />
              </div>
            </>
          ) : (
            <div className="flex h-full flex-1 flex-col items-center justify-center">
              <div className="mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#06C755]" />
              <span className="text-[#06C755]">会話履歴を復元中...</span>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
