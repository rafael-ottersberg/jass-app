import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import './App.css';
import { AuthProvider, useAuth } from './auth/AuthContext';
import Login from './views/Login';
import Register from './views/Register';
import GameList from './views/GameList';
import GamePlay from './views/GamePlay';
import StartGame from './views/StartGame';

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<ScrollablePage />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/" element={<RequireAuth><GameList /></RequireAuth>} />
            <Route path="/games/new" element={<RequireAuth><StartGame /></RequireAuth>} />
          </Route>
          <Route path="/games/:gameId" element={<RequireAuth><GamePlay /></RequireAuth>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

// index.css locks page scrolling so that dragging cards never moves the game
// view. All other pages can be longer than the screen and scroll in here.
function ScrollablePage() {
  return (
    <div className="scrollable-page">
      <Outlet />
    </div>
  );
}

function RequireAuth({ children }) {
  const auth = useAuth();
  if (!auth.isAuthenticated) {
    return <Navigate to="/login" />;
  }
  return children;
}

export default App;
