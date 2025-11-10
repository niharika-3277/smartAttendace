// // src/api.js
// import axios from 'axios';

// // Create an Axios instance
// const api = axios.create({
//   baseURL: 'http://localhost:8000/api/',
// });

// // Request interceptor to attach access token
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem('access_token');
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// }, (error) => Promise.reject(error));

// // Response interceptor to handle token refresh
// api.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     // If token expired and refresh token exists
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;
//       const refreshToken = localStorage.getItem('refresh_token');

//       if (refreshToken) {
//         try {
//           const res = await axios.post('http://localhost:8000/api/token/refresh/', {
//             refresh: refreshToken,
//           });

//           localStorage.setItem('access_token', res.data.access);

//           // Update the failed request with new token
//           originalRequest.headers.Authorization = `Bearer ${res.data.access}`;
//           return axios(originalRequest);
//         } catch (err) {
//           console.log('Refresh token failed, logging out', err);
//           localStorage.clear();
//           window.location.href = '/login';
//           return Promise.reject(err);
//         }
//       }
//     }
//     return Promise.reject(error);
//   }
// );

// export default api;

  // src/api.js
  import axios from "axios";

  // Create an Axios instance
  const api = axios.create({
    baseURL: `${process.env.REACT_APP_API_BASE}/api/`,
    headers: {
      "Content-Type": "application/json",
    },
  });

  // Request interceptor → attach access token
  api.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Response interceptor → handle token refresh
  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      const originalRequest = error.config;

      // If 401 (unauthorized) and we haven’t retried yet
      if (error.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;

        const refreshToken = localStorage.getItem("refresh_token");

        if (refreshToken) {
          try {
            // Try refreshing the access token
            const res = await axios.post(`${process.env.REACT_APP_API_BASE}/api/token/refresh/`, {
              refresh: refreshToken,
            });

            const newAccessToken = res.data.access;
            localStorage.setItem("access_token", newAccessToken);

            // Update the header in the original request
            originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

            // Retry the original request with the new token
            return api(originalRequest);
          } catch (err) {
            console.error("🔴 Refresh token failed:", err);

            // Clear storage and redirect to login
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh_token");
            window.location.href = "/";

            return Promise.reject(err);
          }
        } else {
          // No refresh token → logout
          localStorage.removeItem("access_token");
          window.location.href = "/";
        }
      }

      return Promise.reject(error);
    }
  );

  export default api;
