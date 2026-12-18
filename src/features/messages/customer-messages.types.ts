export interface CustomerMessage {
  id: string;
  sender: string;
  text: string;
  date: string;
  outgoing?: boolean;
}
