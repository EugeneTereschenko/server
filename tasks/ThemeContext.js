const { createContext, useState, useMemo, useCallback, useContext } = React;


// Create a context object

const ThemeContext = createContext();

// Create a provider component
const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(false);

    // Memoize the context value to prevent unnecessary re-renders
    const toggleTheme = useCallback(() => {
        setIsDarkMode(prevMode => !prevMode);
    }, []);

    const value = useMemo(() => ({
        isDarkMode,
        toggleTheme
    }), [isDarkMode, toggleTheme]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};


// Custom hook to use the ThemeContext
const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};