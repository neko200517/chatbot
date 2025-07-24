import { useSettingsStore } from "../store/useSettingsStore";

export const useSettings = () => {
  const aiName = useSettingsStore((state) => state.aiName);
  const userName = useSettingsStore((state) => state.userName);
  const setAiName = useSettingsStore((state) => state.setAiName);
  const setUserName = useSettingsStore((state) => state.setUserName);

  return {
    aiName,
    userName,
    setAiName,
    setUserName,
  };
};
