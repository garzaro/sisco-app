import axios from "axios";
import { getCsrfToken, renovarTokenCsrf } from "@/app/api/csrfToken.js";
import { encerrarSessao } from "@/auth/sessao.js";

const url_base = import.meta.env.VITE_API_BASE_URL;

const CSRF_ENDPOINT = "/api/auth/csrf";
const REFRESH_ENDPOINT = "/api/auth/refresh";
const LOGIN_ENDPOINT = "/api/auth/sign-in";
const METODOS_COM_CSRF = ["post", "put", "delete"];

let renovacaoPromise = null;

const api = axios.create({
  baseURL: url_base,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true
});

api.interceptors.request.use(async (config) => {
  const verbo = (config.method || "get").toLowerCase();
  if (METODOS_COM_CSRF.includes(verbo)) {
    const { token, headerName } = await getCsrfToken(api);
    config.headers.set(headerName, token);
  }
  return config;
});
// se houver um erro 401 ou 403, tenta renovar a sessão
const renovarSessao = () => {
  if (!renovacaoPromise) {
    renovacaoPromise = api.post(REFRESH_ENDPOINT)
      .finally(() => {
        renovacaoPromise = null;
      });
  }

  return renovacaoPromise;
};

/**
 * Interceptor para tratar erros de resposta.
 * Verifica se o erro é 401 ou 403 e tenta renovar a sessão ou o token CSRF.
 * Retorna a configuração da requisição modificada.
 */
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const config = error.config;
    // se não houver configuração ou resposta, rejeita o erro
    if (!config || !error.response) {
      return Promise.reject(error);
    }
    //captura o status e a url
    const status = error.response.status;
    const url = config.url || '';
    // se o status for 401 e a url não for REFRESH_ENDPOINT ou CSRF_ENDPOINT e não tiver sido tentado renovar
    if (status === 401 && url !== REFRESH_ENDPOINT && url !== CSRF_ENDPOINT
      && url !== LOGIN_ENDPOINT && !config._retried401) {
      config._retried401 = true;

      try {
        await renovarSessao();
        return api(config);
      } catch (refreshError) {
        //se a renovação falhar, encerra a sessão
        encerrarSessao(!config.consultaSessao);
        return Promise.reject(refreshError);
      }
    }
    // se o status for 403 e o verbo for POST, PUT ou DELETE e a url não for CSRF_ENDPOINT e não tiver sido tentado renovar
    if (status === 403 && METODOS_COM_CSRF.includes((config.method || 'get').toLowerCase())
      && url !== CSRF_ENDPOINT && !config._retriedCsrf) {
      // marca que a requisição já tentou renovar o token CSRF, evitando loop de retentativas
      config._retriedCsrf = true;
      await renovarTokenCsrf(api);
      return api(config);
    }

    return Promise.reject(error);
  }
);

export default api;
