import ApiServiceClient from "@/app/api/apiClient.js";
import { LocalStorageService } from "@/app/service/LocalStorageService.js";
import { definirUsuario } from "@/auth/sessao.js";

const authApi = ApiServiceClient('/api/auth');
const storageLocal = LocalStorageService();
const LOGIN_ATTEMPTS_KEY = 'sisco_login_attempts';
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_BLOCK_DURATION_MS = 15 * 60 * 1000;

const normalizeEmail = (email) => email.trim().toLowerCase();

const getAttemptState = (email) => {
  const state = storageLocal.obterItem(LOGIN_ATTEMPTS_KEY) || {};
  const attempt = state[normalizeEmail(email)];

  if (attempt?.blockedUntil && attempt.blockedUntil <= Date.now()) {
    delete state[normalizeEmail(email)];
    storageLocal.salvarItem(LOGIN_ATTEMPTS_KEY, state);
    return null;
  }

  return attempt || null;
};

const saveAttemptState = (email, attempt) => {
  const state = storageLocal.obterItem(LOGIN_ATTEMPTS_KEY) || {};
  state[normalizeEmail(email)] = attempt;
  storageLocal.salvarItem(LOGIN_ATTEMPTS_KEY, state);
};

const clearAttemptState = (email) => {
  const state = storageLocal.obterItem(LOGIN_ATTEMPTS_KEY) || {};
  delete state[normalizeEmail(email)];
  storageLocal.salvarItem(LOGIN_ATTEMPTS_KEY, state);
};

const createBlockedLoginError = (blockedUntil) => {
  const error = new Error('Muitas tentativas incorretas. Aguarde 15 minutos e tentar novamente.');
  error.code = 'LOGIN_BLOCKED';
  error.blockedUntil = blockedUntil;
  error.remainingMs = Math.max(0, blockedUntil - Date.now());
  return error;
};

/**
 * Centraliza as operações de autenticação e sessão com a API.
 * As credenciais ficam em cookies HttpOnly; o usuário autenticado vive em memória.
 */
export const AuthService = () => ({
  autenticar: async (credentials) => {
    const attempt = getAttemptState(credentials.email);

    if (attempt?.blockedUntil > Date.now()) {
      throw createBlockedLoginError(attempt.blockedUntil);
    }

    try {
      const response = await authApi.post('/sign-in', credentials);
      clearAttemptState(credentials.email);
      return response;
    } catch (error) {
      console.error("Erro ao autenticar:", error);

      if (error.response?.status === 401) {
        const failedAttempts = (attempt?.failedAttempts || 0) + 1;
        if (failedAttempts >= MAX_LOGIN_ATTEMPTS) {
          const blockedUntil = Date.now() + LOGIN_BLOCK_DURATION_MS;
          saveAttemptState(credentials.email, { failedAttempts, blockedUntil });
          throw createBlockedLoginError(blockedUntil);
        }

        saveAttemptState(credentials.email, { failedAttempts });
      }

      throw error;
    }
  },

  obterSessao: async () => {
    const response = await authApi.get('/me', { consultaSessao: true });
    definirUsuario(response.data);
    return response.data;
  },

  login: (usuario) => {
    definirUsuario(usuario);
  },

  logout: async () => {
    await authApi.post('/logout');
    definirUsuario(null);
  }
});
