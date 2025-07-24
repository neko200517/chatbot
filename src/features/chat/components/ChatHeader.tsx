import React from "react";
import { Button } from "@/components/ui/button";

interface ChatHeaderProps {
  title: string;
  onClear: () => void;
  loading: boolean;
  settingsDialog: React.ReactNode;
}

const ChatHeader: React.FC<ChatHeaderProps> = ({
  title,
  onClear,
  loading,
  settingsDialog,
}) => (
  <header className="flex items-center justify-between rounded-none bg-[#06C755] px-4 py-3 text-center text-lg font-bold text-white sm:rounded-t-2xl">
    <span className="font-bold">{title}</span>
    <div className="flex gap-2">
      {settingsDialog}
      <Button
        className="ml-2 rounded border border-white bg-[#06C755] px-2 py-1 text-xs text-white transition-colors duration-150 hover:border-[#06C755] hover:bg-white hover:text-[#06C755] focus:ring-2 focus:ring-white focus:ring-offset-2 focus:outline-none"
        onClick={onClear}
        disabled={loading}
        aria-label="履歴クリア"
      >
        履歴クリア
      </Button>
    </div>
  </header>
);

export default ChatHeader;
