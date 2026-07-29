import React from 'react';
import Login from './login.js';
import Register from './register.js';


export default function FormData({ login, toggleMode, onSubmit }) {
    if (login) {
        return <Login toggleMode={toggleMode} onSubmit={onSubmit} />;
    } else {
        return <Register toggleMode={toggleMode} onSubmit={onSubmit} />;
    }
}