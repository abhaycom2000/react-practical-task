import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp = ({ onSignUp }) => {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validate = () => {
    if (!form.username || !form.email || !form.password || !form.confirmPassword) {
      return 'All fields are required.';
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) {
      return 'Invalid email format.';
    }
    if (form.password.length < 6) {
      return 'Password must be at least 6 characters.';
    }
    if (form.password !== form.confirmPassword) {
      return 'Passwords do not match.';
    }
    return '';
  };

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = e => {
    e.preventDefault();
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    // Store user in localStorage
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.username === form.username)) {
      setError('Username already exists.');
      return;
    }
    users.push({ username: form.username, email: form.email, password: form.password });
    localStorage.setItem('users', JSON.stringify(users));
    onSignUp({ username: form.username, email: form.email });
    navigate('/products');
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Sign Up</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="username" value={form.username} onChange={handleChange} placeholder="Username" className="border p-2 rounded" />
        <input name="email" value={form.email} onChange={handleChange} placeholder="Email" className="border p-2 rounded" />
        <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" className="border p-2 rounded" />
        <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm Password" className="border p-2 rounded" />
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">Sign Up</button>
      </form>
      <p className="mt-4 text-center">
        Already signed up? <Link to="/login" className="text-blue-500">Login here</Link>
      </p>
    </div>
  );
};

export default SignUp;
