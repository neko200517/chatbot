import React, { useState } from "react";
import { Send } from "lucide-react";
import { Input } from "@/components/ui/input";

type ChatInputProps = {
  onSend: (message: string) => void;
  disabled?: boolean;
};

const ChatInput: React.FC<ChatInputProps> = ({ onSend, disabled }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");

  const handleSend = () => {
    if (!input.trim()) {
      setError("メッセージを入力してください。");
      return;
    }
    onSend(input);
    setInput("");
    setError("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex w-full flex-col gap-1">
      <div className="flex gap-2">
        <Input
          type="text"
          className="flex-1 rounded border px-3 py-2 focus:border-blue-400 focus:ring focus:outline-none"
          placeholder="メッセージを入力..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          aria-label="メッセージ入力"
        />
        <button
          className="flex items-center justify-center rounded border border-[#06C755] bg-[#06C755] px-4 py-2 text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-[#06C755] focus:ring-offset-2 focus:outline-none disabled:opacity-50"
          onClick={handleSend}
          disabled={disabled}
          aria-label="送信"
        >
          <Send size={20} />
        </button>
      </div>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default ChatInput;
