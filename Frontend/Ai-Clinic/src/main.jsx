import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css'; // Tailwind CSS yahan se load hogi

// Context Providers
import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* 1. AuthProvider: Taake login/user state poori app mein chale */}
    <AuthProvider>
      {/* 2. AppProvider: Sidebar toggle aur UI states ke liye */}
      <AppProvider>
        {/* 3. Main App: Jahan hamare saare Routes hain */}
        <App />
      </AppProvider>
    </AuthProvider>
  </React.StrictMode>
);