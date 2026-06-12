import React,{ useState } from 'react';
import {useNavigate} from 'react-router-dom';
import './Loginpage.css';

const Loginpage = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

 const onClickSignIn = () => {
  if (username === '' || password === '') {
    setErrorMsg('Username and password are required');
    return;
  }
  if (password.length < 6){
    setErrorMsg('Password must be at least 6 characters');
    return;
  }

  if (username === 'sara@example.com' && password === 'user123') {
    setErrorMsg('');
    localStorage.setItem('token', 'user_logged_in');
    navigate('/dashboard');
    return;
  }

  setErrorMsg('Invalid username or password');
};

  
  return (
    <div className="login-page">
      <div className="login-container">
        <h1>Task Manager</h1>

        <p>Sign in to open your project dashboard.</p>

        <ul>
          <li>Plan work across To Do, In Progress, and Done</li>
          <li>Track priorities and deadlines in one place</li>
          <li>Your board is saved in this browser</li>
        </ul>
      </div>

      <div className="right-section">
        <div className="login-card">
          <h2>Welcome back</h2>

          <p className="card-text">
            Use your account email and password to continue.
          </p>

          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {errorMsg && <p className="error-msg">{errorMsg}</p>}

          <button type="button" onClick={onClickSignIn} >Sign In</button>
          
        </div>
      </div>
  
    </div>




  );
};

export default Loginpage;