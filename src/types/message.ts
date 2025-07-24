export type Message = {
  message: string;
  isUser: boolean;
  timestamp: number;
};

export interface ChatState {
  messages: Message[];
  addMessage: (msg: Message) => void;
  clearMessages: () => void;
}
