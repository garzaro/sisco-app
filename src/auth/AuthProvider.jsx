import { useCallback, useEffect, useMemo, useState } from "react";
import { AuthService } from "@/app/service/AuthService.js";
import { AuthContext } from "@/auth/AuthContext.jsx";
import { obterUsuario, registrarObservador } from "@/auth/sessao.js";

/**
 * Fonte de verdade do estado global de autenticacao.
 * O usuario vem do backend e vive apenas em memoria.
 **/

export function AuthProvider({ children }) {
  const auth = useMemo(() => AuthService(), []);
  const [loggedUser, setLoggedUser] = useState(() => obterUsuario());
  const [isAuthenticated, setIsAuthenticated] = useState(() => !!obterUsuario());
  const [isLoading, setIsLoading] = useState(true);

  //funcao chamada sempre que o usuario muda
  useEffect(() => registrarObservador((usuario) => {
    setLoggedUser(usuario);
    setIsAuthenticated(!!usuario);
  }), []);
  //tenta recuperar o usuario logado no backend
  useEffect(() => {
    let ativo = true;
    // executa quando o usuario muda
    auth.obterSessao()
      .catch(() => {
        if (ativo) {
          setLoggedUser(null);
          setIsAuthenticated(false);
        }
      })
      .finally(() => {
        if (ativo) setIsLoading(false);
      });

    return () => {
      ativo = false;
    };
    //[auth] executa quando o usuario muda
  }, [auth]);

  //login chama a api, obtendo o usuario do backend
  const login = useCallback((usuario) => {
    auth.login(usuario);
    setLoggedUser(usuario);
    setIsAuthenticated(true);
  }, [auth]);

  //logout chama a api e remove o usuario
  const logout = useCallback(async () => {
    await auth.logout();
    setLoggedUser(null);
    setIsAuthenticated(false);
  }, [auth]);

  //contexto disponibilizado para os filhos
  const contextValue = useMemo(() => ({
    isAuthenticated,
    loggedUser,
    isLoading,
    login,
    logout
  }), [isAuthenticated, loggedUser, isLoading, login, logout]);

  //retorna o contexto
  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}
