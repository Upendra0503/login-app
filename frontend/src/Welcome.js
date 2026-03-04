import React from 'react';
import "./welcome.css"

const Welcome = () => {
    const username = localStorage.getItem('username');
    return <h1 className="welcomeHead">Welcome, {username}!</h1>;
};

export default Welcome;