// The logged-in user, as sent by the backend
export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
}

export interface LoginRequest {
  login: string; // an email or a username
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

export interface RegisterRequest {
  name: string;
  username: string;
  email: string;
  password: string;
}
