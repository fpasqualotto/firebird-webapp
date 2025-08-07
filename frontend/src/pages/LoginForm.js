import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Preencha todos os campos');
      return;
    }
    
    const success = await login(email, password);
    if (success) {
      navigate('/');
    } else {
      setError('Credenciais inválidas');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <h2>Login</h2>
      <p>to get started</p>
      
      {error && <div className="error-message">{error}</div>}
      
      <div className="form-group">
        <input
          type="email"
          placeholder="username@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      
      <div className="form-group">
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      
      <div className="form-options">
        <a href="#" className="forgot-password">Forgot Password?</a>
      </div>
      
      <button type="submit" className="login-button">Continue</button>
      
      <div className="register-link">
        <span>New User? </span>
        <Link to="/register" className="register-link">Register</Link>
      </div>
    </form>
  );
}

export default LoginForm;