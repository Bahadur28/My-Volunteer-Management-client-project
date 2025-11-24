import axios from 'axios';

const axiosPublic = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

const axiosSecure = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Request interceptor to add auth token
axiosSecure.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('volunteer-token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiration
axiosSecure.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      localStorage.removeItem('volunteer-token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export { axiosPublic, axiosSecure };