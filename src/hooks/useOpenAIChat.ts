import { useState } from "react";
import { getAIResponse } from "@/lib/openai";
import { useChatStore } from "@/store/useChatStore";

export const useOpenAIChat = () => {
  const [loading, setLoading] = useState(false);
  const aiName = useChatStore((state) => state.aiName);
  const userName = useChatStore((state) => state.userName);

  const sendMessage = async (userMessage: string): Promise<string> => {
    setLoading(true);
    try {
      const aiMsg = await getAIResponse(userMessage, aiName, userName);
      return aiMsg;
    } finally {
      setLoading(false);
    }
  };

  return { sendMessage, loading };
};
