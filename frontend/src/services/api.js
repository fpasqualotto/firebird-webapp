import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000', // Remova /api se estiver dando 404
  timeout: 5000,
});

// Adicione um interceptor para debug
api.interceptors.response.use(
  response => {
    console.log('✅ Resposta da API:', response.config.url, response.data);
    return response;
  },
  error => {
    console.error('❌ Erro na API:', error.config?.url, error.message);
    return Promise.reject(error);
  }
);

export default api;