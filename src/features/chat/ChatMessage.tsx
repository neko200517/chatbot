import React from "react";

// シンプルなアバター（ユーザー: 青, AI: 緑）
const UserAvatar = () => (
  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-400 font-bold text-white shadow">
    <span aria-label="ユーザー">U</span>
  </div>
);
const AIAvatar = () => (
  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-400 font-bold text-white shadow">
    <span aria-label="AI">AI</span>
  </div>
);

type ChatMessageProps = {
  message: string;
  isUser: boolean;
  timestamp: number;
};

const ChatMessage: React.FC<ChatMessageProps> = ({
  message,
  isUser,
  timestamp,
}) => {
  const timeString = new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
  return (
    <div
      className={`flex items-end ${
        isUser ? "justify-end" : "justify-start"
      } mb-2 gap-2`}
      aria-live="polite"
    >
      {!isUser && <AIAvatar />}
      <div className="flex max-w-[80%] flex-col items-end sm:max-w-[260px]">
        <div
          className={`rounded-lg px-4 py-2 text-sm break-words shadow md:text-base ${
            isUser
              ? "rounded-br-none bg-[#06C755] text-white"
              : "rounded-bl-none bg-gray-200 text-gray-900"
          }`}
          style={{ wordBreak: "break-word", overflowWrap: "break-word" }}
        >
          {message}
        </div>
        <span className="mt-1 text-xs text-gray-400">{timeString}</span>
      </div>
      {isUser && <UserAvatar />}
    </div>
  );
};

export default ChatMessage;
