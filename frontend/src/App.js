import React from 'react';
import './App.css';
import { useNavigate } from 'react-router-dom';

function App() {

  const navigate = useNavigate();

    return (
      <div className="App">
         <header className="App-header">

          <nav className='navbar'>

            <h2 className='logo'>Glowora.lk</h2>

            <div className="nav-links">
              <a href="/">Home</a>
              <a href="/login">Login</a>
              <a href="/register">Create Account</a>
            </div>

          </nav>

          <div className="hero-content">

            <h1>Glowora.lk</h1>

            <h3>Your Beauty, Your Glow</h3>

            <p>
              Discover your natural beauty with our
              exclusive collection of cosmetics and skincare products.
            </p>

            <button 
               className="users-button"
               onClick={() => navigate('/login')}
            >
              Shop Now
            </button>


          </div>
        
         </header>
      </div>
    );
};

export default App;
