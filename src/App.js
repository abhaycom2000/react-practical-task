import React, { useState, useEffect, useContext } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import LandingPage from './Pages/LandingPage';
import SignUp from './Pages/SignUp';
import Login from './Pages/Login';
import Products from './Pages/Products';
import AddProductForm from './Pages/AddProductForm';
import Footer from './components/Footer';

function App() {
  const [user, setUser] = useState(null);
  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) {
      setUser(JSON.parse(loggedInUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('loggedInUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('loggedInUser');
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={user ? <LandingPage /> : <Navigate to="/login" />} />
        <Route
          path="/signup"
          element={!user ? <SignUp onSignUp={handleLogin} /> : <Navigate to="/" />}
        />
        <Route
          path="/login"
          element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />}
        />

        <Route
          path="/products"
          element={user ? <Products user={user} /> : <Navigate to="/login" />}
        />
        <Route
          path="/products/add"
          element={user ? <AddProductForm /> : <Navigate to="/login" />}
        />
        <Route
          path="/products/update/:id"
          element={user ? <AddProductForm /> : <Navigate to="/login" />}
        />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
