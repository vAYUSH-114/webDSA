import express from 'express';
import { createUser, login, getMe, logout } from '../service/user.js';
export const userRoute = express.Router();

userRoute.post('/register', createUser);
userRoute.post('/login', login);
userRoute.get('/me', getMe);
userRoute.post('/logout', logout);
