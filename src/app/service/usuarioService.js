import ApiServiceClient from "@/app/api/apiClient.js";
import * as messages from "@/components/toastr/toastr.js";

const usuarioApi = ApiServiceClient('/api/user/sisco');

function UsuarioService() {
  return {
    salvar: (usuario) => {
      return usuarioApi.post('/join/sign-up', usuario);
      messages.successMessage("Usuário salvo com sucesso. Faça login!");
    },

    atualizar: async (usuario) => {
      try {
        return await usuarioApi.put(`/usuario/${usuario.id}`, usuario);
      } catch (error) {
        console.error("Erro ao atualizar:", error);
        throw new Error("Não foi possivel atualizar usuário");
      }
    },

    deletar: async (id) => {
      try {
        return await usuarioApi.delete(`/usuario/${id}`);
      } catch (error) {
        console.error("Erro ao deletar:", error);
        throw new Error("Não foi possivel deletar usuário");
      }
    },
  }
}

export default UsuarioService;
