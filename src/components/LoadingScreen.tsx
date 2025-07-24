import React from "react";

const LoadingScreen: React.FC<{ message?: string }> = ({ message }) => (
  <div className="flex h-full flex-1 flex-col items-center justify-center">
    <div className="mb-4 h-12 w-12 animate-spin rounded-full border-b-2 border-[#06C755]" />
    <span className="text-[#06C755]">{message || "会話履歴を復元中..."}</span>
  </div>
);

export default LoadingScreen;
