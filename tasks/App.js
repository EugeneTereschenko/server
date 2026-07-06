// App.js (simple ES6+ example)
function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);