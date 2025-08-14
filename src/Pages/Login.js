import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === form.username && u.password === form.password);
    if (!user) {
      setError('Invalid username or password.');
      return;
    }
    onLogin({ username: user.username, email: user.email });
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="username" value={form.username} onChange={handleChange} placeholder="Username" className="border p-2 rounded" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="border p-2 rounded" />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">Login</button>
      </form>
      <p className="mt-4 text-center">
        Don’t have an account? <Link to="/signup" className="text-blue-500">Sign up here</Link>
      </p>
    </div>
  );
};

export default Login;
