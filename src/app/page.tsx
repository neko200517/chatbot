"use client";

import React from "react";
import { ChatWindow } from "@/features/chat";

export default function ChatPage() {
  return (
    <div className="flex h-screen items-center justify-center bg-[#4CC764] p-4 sm:p-4">
      <ChatWindow title="あいちゃんボット" />
    </div>
  );
}
