import { createContext, useState, useContext } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentModule, setCurrentModule] = useState('Dashboard');

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <AppContext.Provider value={{ isSidebarOpen, toggleSidebar, currentModule, setCurrentModule }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);