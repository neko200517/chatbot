import React, { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

type Message = {
  message: string;
  isUser: boolean;
  timestamp: number;
};

type ChatListProps = {
  messages: Message[];
};

const ChatList: React.FC<ChatListProps> = ({ messages }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div
      className="scrollbar-none flex-1 overflow-y-auto px-2 py-4"
      role="log"
      aria-live="polite"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {messages.map((msg, idx) => (
        <ChatMessage
          key={idx}
          message={msg.message}
          isUser={msg.isUser}
          timestamp={msg.timestamp}
        />
      ))}
      <div ref={bottomRef} />
      <style jsx>{`
        div::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default ChatList;
