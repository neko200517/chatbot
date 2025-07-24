"use client";
import React, { useState, useEffect } from "react";
import { ChatList, ChatInput, ChatHeader } from "@/features/chat";
import { useChatStore } from "@/store/useChatStore";
import { useOpenAIChat } from "@/hooks/useOpenAIChat";
import { useHydrated } from "@/hooks/useHydrated";
import { SettingsDialog } from "@/features/settings";
import LoadingScreen from "@/components/LoadingScreen";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";

export default function ChatPage() {
  const {
    messages,
    addMessage,
    clearMessages,
    aiName,
    userName,
    setAiName,
    setUserName,
  } = useChatStore();
  const hydrated = useHydrated(useChatStore);
  const { sendMessage, loading } = useOpenAIChat();
  const [aiNameInput, setAiNameInput] = useState(aiName);
  const [userNameInput, setUserNameInput] = useState(userName);

  useEffect(() => {
    setAiNameInput(aiName);
  }, [aiName]);
  useEffect(() => {
    setUserNameInput(userName);
  }, [userName]);

  const handleSend = async (msg: string) => {
    addMessage({ message: msg, isUser: true, timestamp: Date.now() });
    try {
      const aiMsg = await sendMessage(msg);
      addMessage({ message: aiMsg, isUser: false, timestamp: Date.now() });
    } catch {
      toast.error("エラーが発生しました。AIの返答が取得できませんでした。", {
        duration: 4000,
      });
      addMessage({
        message: "エラーが発生しました。",
        isUser: false,
        timestamp: Date.now(),
      });
    }
  };

  const settingsDialog = (
    <SettingsDialog
      aiNameInput={aiNameInput}
      setAiNameInput={setAiNameInput}
      userNameInput={userNameInput}
      setUserNameInput={setUserNameInput}
      setAiName={setAiName}
      setUserName={setUserName}
    />
  );

  return (
    <>
      <Toaster position="top-center" richColors />
      {/* PC: スマホ実機風の枠、スマホ: チャットウィンドウのみ全画面 */}
      <div className="flex h-screen items-center justify-center bg-[#4CC764] p-4 sm:p-4">
        {/* PC表示: スマホ枠＋ウィンドウ */}
        <div className="hidden sm:relative sm:flex sm:h-[760px] sm:w-[370px] sm:flex-col sm:items-center sm:rounded-[2.5rem] sm:border-4 sm:border-[#d1d5db] sm:bg-[#e5e5e5] sm:shadow-2xl">
          {/* スピーカー */}
          <div className="absolute top-3 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-gray-400 opacity-60" />
          {/* チャットウィンドウ本体 */}
          <div className="absolute top-8 right-4 bottom-8 left-4 flex flex-col overflow-hidden rounded-2xl bg-white">
            <ChatHeader
              title="チャットボット"
              onClear={clearMessages}
              loading={loading}
              settingsDialog={settingsDialog}
            />
            {hydrated ? (
              <>
                <ChatList messages={messages} />
                <div className="border-t bg-white p-3">
                  <ChatInput onSend={handleSend} disabled={loading} />
                </div>
              </>
            ) : (
              <LoadingScreen />
            )}
          </div>
          {/* ホームバー */}
          <div className="absolute bottom-3 left-1/2 h-2 w-24 -translate-x-1/2 rounded-full bg-gray-400 opacity-60" />
        </div>
        {/* スマホ表示: チャットウィンドウのみ全画面 */}
        <div className="fixed inset-0 flex flex-col bg-white sm:hidden">
          <ChatHeader
            title="チャットボット"
            onClear={clearMessages}
            loading={loading}
            settingsDialog={settingsDialog}
          />
          {hydrated ? (
            <>
              <ChatList messages={messages} />
              <div className="border-t bg-white p-3">
                <ChatInput onSend={handleSend} disabled={loading} />
              </div>
            </>
          ) : (
            <LoadingScreen />
          )}
        </div>
      </div>
    </>
  );
}
