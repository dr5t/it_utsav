import React, { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'system');

    useEffect(() => {
        const root = document.documentElement;
        const systemDark = window.matchMedia('(prefers-color-scheme: dark)');

        const applyTheme = () => {
            if (theme === 'dark') {
                root.setAttribute('data-theme', 'dark');
            } else if (theme === 'light') {
                root.setAttribute('data-theme', 'light');
            } else {

                if (systemDark.matches) {
                    root.setAttribute('data-theme', 'dark');
                } else {
                    root.setAttribute('data-theme', 'light');
                }
            }
        };

        applyTheme();
        localStorage.setItem('theme', theme);
        if (theme === 'system') {
            const listener = (e) => {
                if (e.matches) root.setAttribute('data-theme', 'dark');
                else root.setAttribute('data-theme', 'light');
            };
            systemDark.addEventListener('change', listener);
            return () => systemDark.removeEventListener('change', listener);
        }

    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
