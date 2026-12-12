export interface ApiSuccess<T> {
  success: true;
  data: T;
}
export interface ApiMessage {
  success: true;
  message: string;
}
