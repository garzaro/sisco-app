import "@/app/api/csrfToken.js";
import api from "@/app/api/db-connection.js";
const httpClient = api;

/**
 * Monta o objeto de configuração para requisições HTTP.
 * @returns {Object} Objeto de configuração para requisições HTTP.
 * Cria um cliente de serviços para uma URL base da API.
 * Disponibiliza operações HTTP que combinam a URL base com o caminho informado.
 */
const ApiServiceClient = (apiurl) => {
  return {
    apiurl: apiurl,
    post: (url, objeto) => {
      const requestUrl = `${apiurl}${url}`;
      return httpClient.post(requestUrl, objeto);
    },
    put: (url, objeto) => {
      const requestUrl = `${apiurl}${url}`;
      return httpClient.put(requestUrl, objeto);
    },
    get: (url, config) => {
      const requestUrl = `${apiurl}${url}`;
      return httpClient.get(requestUrl, config);
    },
    delete: (url) => {
      const requestUrl = `${apiurl}${url}`;
      return httpClient.delete(requestUrl);
    }

  }
}
export default ApiServiceClient;
