import { createContext } from "react";

export const AuthContext = createContext({
  isAuthenticated: false,
  isAdmin: false,
  setIsAuthenticated: (value: boolean) => {},
  setIsAdmin: (value: boolean) => {},
  login: (username: string, password: string) => Promise.resolve(false),
  logout: () => {},
});