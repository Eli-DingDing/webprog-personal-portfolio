import React, { createContext, useReducer, useEffect } from 'react';

export const ThemeContext = createContext();

const getInitialTheme = () => {
  const saved = localStorage.getItem('webprog-theme');
  return saved ? JSON.parse(saved) : false;
};

const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_THEME':
      return { darkMode: !state.darkMode };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({
    darkMode: getInitialTheme(),
  }));

  useEffect(() => {
    localStorage.setItem('webprog-theme', JSON.stringify(state.darkMode));
    document.documentElement.classList.toggle('dark', state.darkMode);
  }, [state.darkMode]);

  return (
      <ThemeContext.Provider value={{ state, dispatch }}>
        {children}
      </ThemeContext.Provider>
  );
};