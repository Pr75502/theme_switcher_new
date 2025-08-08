import { useTheme } from './hooks/useTheme';
import './App.css';
import './theme.css';

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-container">
      <h1>Theme Switcher</h1>
      <p>Current theme: {theme}</p>
      <button onClick={toggleTheme}>
        Toggle to {theme === 'light' ? 'Dark' : 'Light'} Theme
      </button>
      <p>
        This is an example of a theme switcher using React Context and LocalStorage.
      </p>
    </div>
  );
}

export default App;
