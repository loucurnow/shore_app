import './App.css';
import React, { useState, useEffect } from 'react';
import Home from './components/Home.js';
import Login from './components/Login.js';
import supabase from './supabase'; 
import { SessionContextProvider } from '@supabase/auth-helpers-react'

function App({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUser(user);
      }
    };

    fetchUser();

    // Listen for auth state changes
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setUser(session.user);
      } else {
        setUser(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
  };


  return (
    <SessionContextProvider
      supabaseClient={supabase}
      initialSession={session}>
    <div className="App">
      {user ? (
        <div>
          <h2>Welcome, {user.user_metadata?.full_name || user.email}!</h2>
          <Home />
        </div>
      ) : (
        <div>
          <Login onLogin={handleLogin} />
        </div>
      )}
    </div>
    </SessionContextProvider>
  );
}

export default App;
