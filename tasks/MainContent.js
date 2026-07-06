const MainContent = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  const themeStyles = {
    backgroundColor: isDarkMode ? '#2c3e50' : '#ecf0f1',
    color: isDarkMode ? '#fff' : '#000',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={themeStyles}>
      <h1>{isDarkMode ? 'Dark Mode Active' : 'Light Mode Active'}</h1>
      <button onClick={toggleTheme}>
        Switch to {isDarkMode ? 'Light' : 'Dark'}
      </button>
    </div>
  );
};