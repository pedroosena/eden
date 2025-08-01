import React, { createContext, useState, useEffect, useContext } from "react";
import colors from "../../constants/colors";

export const ThemeContext = createContext({
    currentTheme: 'light', 
    toggleTheme: () => {},
});

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
    
    const [theme, setTheme] = useState('light');

    function toggleTheme() {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    }
    
    return(
        <ThemeContext.Provider value={{currentTheme: theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider;
export const useTheme = () => {
    const { currentTheme, toggleTheme } = useContext(ThemeContext)
    const theme = colors[currentTheme] ?? colors.light
    return { theme, toggleTheme }
}