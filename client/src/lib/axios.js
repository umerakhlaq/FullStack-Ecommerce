import axios from "axios";

const api = axios.create({
  baseURL: "https://backend-ecommerce-tau.vercel.app/" ||"http://localhost:5000",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  }
);

export default api;




// import axios from 'axios';

// const api = axios.create({
//   baseURL: 'https://backend-ecommerce-tau.vercel.app'|| 'http://localhost:5000',
//   withCredentials: true, // Cookies bhejne ke liye
// });

// // Request Interceptor: Har API request se pehle LocalStorage se token utha kar attach karega
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// }, (error) => {
//   return Promise.reject(error);
// });

// export default api;