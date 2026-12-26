import axios from "axios";

// CREATE AXIOS INSTANCE

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,

  timeout: 10000,

  headers: {
    Accept: "application/json"
  }
});

// STORE ACCESS TOKEN IN MEMORY

let accessToken = "";

export function setAccessToken(token) {
  accessToken = token;
}

// REQUEST INTERCEPTOR

api.interceptors.request.use(

  (config) => {

    if (accessToken && config.url === "/auth/me") {

      config.headers.Authorization =
        `Bearer ${accessToken}`;

    }

    console.log(
      "Request:",
      config.method?.toUpperCase(),
      config.url
    );

    return config;

  },

  (error) => {

    return Promise.reject(error);

  }

);

// RESPONSE INTERCEPTOR

api.interceptors.response.use(

  (response) => {

    console.log("Response Status:", response.status);

    return response;

  },

  (error) => {

    if (error.response?.status === 401) {

      console.log("Authentication failed or token expired");

    } else if (error.response?.status === 403) {

      console.log("Access forbidden");

    } else if (error.response?.status >= 500) {

      console.log("Server error");

    } else if (!error.response && !axios.isCancel(error)) {

      console.log("Network or connection error");

    }

    return Promise.reject(error);

  }

);

export default api;