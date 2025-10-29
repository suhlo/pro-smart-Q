
export interface Source {
  uri: string;
  title: string;
}

export type MessageRole = 'user' | 'model';

export interface ChatMessage {
  id: string;
  role: MessageRole;
  text: string;
  sources?: Source[];
}
