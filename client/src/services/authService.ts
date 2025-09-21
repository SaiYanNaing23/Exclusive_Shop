import { config } from "@/config/env";

// Base API configuration
const API_BASE_URL = config.API_BASE_URL;

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface SignUpRequest {
  name: string;
  email?: string;
  phone?: string;
  password: string;
}

export interface SignUpResponse {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  token?: string;
}

export interface LoginRequest {
  email?: string;
  phone?: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  token: string;
}

// Helper function to determine if the input is email or phone
function parseEmailOrPhone(emailOrPhone: string): {
  email?: string;
  phone?: string;
} {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (emailRegex.test(emailOrPhone)) {
    return { email: emailOrPhone };
  } else {
    return { phone: emailOrPhone };
  }
}

// Auth service functions
export const authService = {
  // Sign up user
  async signUp(data: {
    name: string;
    emailOrPhone: string;
    password: string;
  }): Promise<ApiResponse<SignUpResponse>> {
    try {
      const { email, phone } = parseEmailOrPhone(data.emailOrPhone);

      const requestBody: SignUpRequest = {
        name: data.name,
        password: data.password,
        ...(email && { email }),
        ...(phone && { phone }),
      };

      const response = await fetch(`${API_BASE_URL}/api/auth/sign-up`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: result.message || "Signup failed",
        };
      }

      return {
        success: true,
        data: result.data || result,
        message: result.message || "Account created successfully",
      };
    } catch (error) {
      console.error("Signup error:", error);
      return {
        success: false,
        error: "Network error. Please try again.",
      };
    }
  },

  // Log in user
  async login(data: {
    emailOrPhone: string;
    password: string;
  }): Promise<ApiResponse<LoginResponse>> {
    try {
      const { email, phone } = parseEmailOrPhone(data.emailOrPhone);

      const requestBody: LoginRequest = {
        password: data.password,
        ...(email && { email }),
        ...(phone && { phone }),
      };

      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestBody),
      });

      const result = await response.json();

      if (!response.ok) {
        return {
          success: false,
          error: result.message || "Login failed",
        };
      }

      // Store token in localStorage if provided
      if (result.token || result.data?.token) {
        localStorage.setItem("authToken", result.token || result.data.token);
      }

      return {
        success: true,
        data: result.data || result,
        message: result.message || "Logged in successfully",
      };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error: "Network error. Please try again.",
      };
    }
  },

  // Logout user
  logout(): void {
    localStorage.removeItem("authToken");
  },

  // Get stored token
  getToken(): string | null {
    return localStorage.getItem("authToken");
  },

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
