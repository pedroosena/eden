import React, { useContext } from "react";
import { ThemeContext } from "../contexts/ThemeContext";

export const useTheme = () => {
    const { colors, currentTheme, toggleTheme } = useContext(ThemeContext);
    return { colors, currentTheme, toggleTheme }
}