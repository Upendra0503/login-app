import React, { useState } from 'react';
import axios from 'axios';
import "./login.css"

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('http://localhost:5000/login', { username, password });
            if (response.status === 200) {
                localStorage.setItem('username', username);
                window.location.href = '/welcome';
            }
        } catch (err) {
            setError(err.response.data.message);
        }
    };

    return (
        <div className='loginCont'>
            <h2>Login</h2>
            <form onSubmit={handleLogin} className='formCont'>
                <label className='usernameLabel' htmlFor="usernameId">USERNAME</label>
                <input
                    type="text"
                    id="usernameId"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    className='usernameInput'
                />
                <label className='usernameLabel' htmlFor="passwordId">PASSWORD</label>
                <input
                    type="password"
                    id="passwordId"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className='usernameInput'
                />
                <button className='loginButton' type="submit">Login</button>
            </form>
            {error && <p>{error}</p>}
        </div>
    );
};

export default Login;