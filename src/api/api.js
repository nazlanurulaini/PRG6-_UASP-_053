import axios from 'axios';

const BASE_URL = 'http://10.1.13.32:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;