import type { User, AuthState } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

interface AuthResponse {
  user: User;
  token: string;  // JWT token from backend
}

// Helper to store token
function setAuthToken(token: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', token);
  }
}

// Helper to get token
export function getAuthToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
}

// Helper to clear token
function clearAuthToken() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
  }
}

export async function signUp(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/api/auth/signup`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to sign up");
  }

  const data: AuthResponse = await response.json();
  setAuthToken(data.token);  // Store token in localStorage
  return data;
}

export async function signIn(
  email: string,
  password: string
): Promise<AuthResponse> {
  const response = await fetch(`${API_URL}/api/auth/signin`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to sign in");
  }

  const data: AuthResponse = await response.json();
  setAuthToken(data.token);  // Store token in localStorage
  return data;
}

export async function signOut(): Promise<void> {
  const token = getAuthToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}/api/auth/signout`, {
    method: "POST",
    headers,
    credentials: "include",
  });

  clearAuthToken();  // Clear token from localStorage

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || "Failed to sign out");
  }
}

export async function getSession(): Promise<User | null> {
  try {
    const token = getAuthToken();
    const headers: HeadersInit = {};

    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}/api/auth/session`, {
      headers,
      credentials: "include",
    });

    if (!response.ok) {
      clearAuthToken();  // Clear invalid token
      return null;
    }

    const data = await response.json();
    return data.user || null;
  } catch {
    clearAuthToken();  // Clear token on error
    return null;
  }
}
