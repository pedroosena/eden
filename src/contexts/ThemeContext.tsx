import React, { createContext, useState, useEffect, useContext } from "react";
import colors from "../../constants/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const ThemeContext = createContext({
  currentTheme: "light",
  toggleTheme: () => {},
});

const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    async function getTheme() {
      try {
        const result = await AsyncStorage.getItem("theme");
        if (result) {
          setTheme(result);
        }
      } catch (error) {
        console.log(error);
      }
    }

    getTheme();
  }, []);

  function toggleTheme() {
    AsyncStorage.setItem("theme", theme === "light" ? "dark" : "light");
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }

  return (
    <ThemeContext.Provider value={{ currentTheme: theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
export const useTheme = () => {
  const { currentTheme, toggleTheme } = useContext(ThemeContext);
  const theme = colors[currentTheme] ?? colors.light;
  return { theme, toggleTheme };
};
