// Kapcsolati e-mail cím: csak itt kell átírni, mindenhol ezt használja az oldal.
export const CONTACT_EMAIL = "tinkodev@gmail.com";

// API Configuration
export const API_CONFIG = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://cyber-style-portfolio.onrender.com",
  endpoints: {
    contact: "/contact",
  },
} as const;

export const getApiUrl = (endpoint: string): string => {
  return `${API_CONFIG.baseUrl}${endpoint}`;
};

