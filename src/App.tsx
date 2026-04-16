import React, { useState } from 'react';
import Login from './components/Login';
import Home from './components/Home';
import './styles.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="container">
      {isLoggedIn ? <Home /> : <Login onLogin={() => setIsLoggedIn(true)} />}
    </div>
  );
}

export default App;
