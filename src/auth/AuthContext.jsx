import { createContext } from "react";

/**
 * Define o contexto global de autenticação.
 * 
 * Contem o estado de autenticação e as funções para:
 * - login: fazer login do usuario
 * - logout: fazer logout do usuario
 */
export const AuthContext = createContext({
  isAuthenticated: false,
  loggedUser: null,
  isLoading: true,
  login: () => { },
  logout: async () => { },
});
