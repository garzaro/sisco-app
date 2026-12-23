import toastr from "toastr";

toastr.options = {
  "closeButton": false,
  "debug": false,
  "newestOnTop": true,
  "progressBar": true,
  "positionClass": "toast-bottom-center",
  "preventDuplicates": true,
  "onclick": null,
  "showDuration": "300",
  "hideDuration": "1000",
  "timeOut": "5000",
  "extendedTimeOut": "1000",
  "showEasing": "swing",
  "hideEasing": "linear",
  "showMethod": "fadeIn",
  "hideMethod": "fadeOut"
}

export function notification(titulo, mensagem, tipo) {
  toastr[tipo](mensagem, titulo);
}
export function errorLoginMessage(error) {
  const status = error?.response?.status;
  const mensagemApi = error?.response?.data?.message;
  let mensagem = mensagemApi;

  if (error?.code === 'LOGIN_BLOCKED') {
    mensagem = error.message;
  } else if (status === 401) {
    mensagem = mensagemApi || 'E-mail ou senha incorretos.';
  } else if (!error?.response) {
    mensagem = 'Não foi possível conectar à API. Verifique sua conexão e tente novamente.';
  } else if (status === 502) {
    mensagem = 'O gateway não conseguiu alcançar a API. Tente novamente em instantes.';
  } else if (status === 503) {
    mensagem = 'A API está temporariamente indisponível. Tente novamente em instantes.';
  } else if (status === 504) {
    mensagem = 'A API demorou para responder. Tente novamente em instantes.';
  } else {
    mensagem = mensagemApi || 'Não foi possível fazer login. Tente novamente.';
  }

  notification('Erro ao fazer login!', mensagem, 'error');
}
export function errorSaveUserMessage(mensagem) {
  notification('Erro ao cadastrar usuario! ', mensagem, 'error');
}
export function errorSaveEscolaMessage(mensagem) {
  notification('Erro ao cadastrar escola! ', mensagem, 'error');
}
export function errorSaveProvedorMessage(mensagem) {
  notification('Erro ao cadastrar provedor! ', mensagem, 'error');
}
export function errorSaveMessage(mensagem) {
  notification('Ocorreu um erro! ', mensagem, 'error');
}
export function successMessage(mensagem) {
  notification('Sucesso', mensagem, 'success');
}
export function alertMessage(mensagem) {
  notification('Alerta', mensagem, 'warning');
}
