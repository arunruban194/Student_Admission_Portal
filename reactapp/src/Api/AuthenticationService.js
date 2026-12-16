import http from './http';

export const userLogin = (authRequest) => http.post('/api/v1/auth/login', authRequest);

export const userSignup = (user) => http.post('/users/addUser', user);

export const fetchUserData = () => http.get('/api/v1/auth/userinfo');
