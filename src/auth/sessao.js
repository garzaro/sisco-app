/**
 * gerencia a sessao do usuario, usuario fica em memoria, nao persistente.
 * Rotas privadas recebem rotaPrivada=true;
 * **/

const LOGIN_PATH = '/sign-in';

let usuario = null;
let rotaPrivada = false;
/**
 * um set de funcoes que serao chamadas sempre que o usuario mudar
 * **/
const observadores = new Set();

export const obterUsuario = () => usuario;
/**
 * @param {object} novoUsuario
 * **/
export const definirUsuario = (novoUsuario) => {
  usuario = novoUsuario;
  //notifica todos os observadores que o usuario mudou
  observadores.forEach((observar) => observar(usuario));
};
/** Adiciona a função observadora ao conjunto para ser notificada 
 * em mudanças do usuário e retorna uma função de limpeza para removê-la.
 * **/
export const registrarObservador = (observar) => {
  observadores.add(observar);
  return () => observadores.delete(observar);
};
/**
 * @param {boolean} privada
 * **/
export const marcarRotaPrivada = (privada) => {
  rotaPrivada = privada;
};

export const encerrarSessao = (redirecionar = true) => {
  definirUsuario(null);

  if (redirecionar && rotaPrivada) {
    window.location.assign(LOGIN_PATH);
  }
};
