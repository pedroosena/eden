import { createContext, useState,  } from "react";
import { Colors } from "../utils/Colors";

export const ThemeContext = createContext({
    currentTheme: 'light', 
    toggleTheme: () => {},
    colors: {}
});

const ThemeProvider = ({ children }) => {
    
    const [theme, setTheme] = useState('light');

    function toggleTheme(newTheme) {
        setTheme(newTheme)
    }
    
    const colors = theme === 'light' ? Colors.light : Colors.dark

    return(
        <ThemeContext.Provider value={{currentTheme: theme, toggleTheme, colors}}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider;