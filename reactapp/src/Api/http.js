import axios from 'axios';

// One place for the API address and the login token.
const http = axios.create({
    baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8080'
});

http.interceptors.request.use((config) => {
    const token = localStorage.getItem('USER_KEY');
    if (token && token !== 'undefined') {
        config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
});

// Token missing or expired: go back to the login page.
http.interceptors.response.use((response) => response, (error) => {
    const isLogin = error.config && error.config.url.endsWith('/auth/login');
    if (error.response && error.response.status === 401 && !isLogin) {
        localStorage.clear();
        window.location.href = window.location.pathname.startsWith('/admin') ? '/admin/login' : '/user/login';
    }
    return Promise.reject(error);
});

// A short message for alert() when a save or delete fails.
export const errorMessage = (error) => {
    if (!error.response) {
        return 'Cannot reach the server. Is the backend running?';
    }
    const message = error.response.data && error.response.data.message;
    return error.response.status === 400 && (!message || message.startsWith('JSON parse error'))
        ? 'Please check the values you entered.'
        : message || 'Something went wrong. Please try again.';
};

export default http;
