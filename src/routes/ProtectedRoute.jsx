import {useEffect} from "react";
import {Navigate} from "react-router";
import {useAuth} from "@/auth/useAuth.jsx";
import {marcarRotaPrivada} from "@/auth/sessao.js";


export default function ProtectedRoute ({ children }) {
  const { isAuthenticated, isLoading } = useAuth();

  useEffect(() => {
    marcarRotaPrivada(true);
    return () => marcarRotaPrivada(false);
  }, []);

  if ( isLoading ) {
    return null;
  }

  if ( !isAuthenticated ) {
    return <Navigate to="/sign-in" replace />
  }

  return children;
};
