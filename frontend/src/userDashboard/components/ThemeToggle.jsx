import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <button onClick={() => setDarkMode(!darkMode)} className="text-gray-700 dark:text-white">
      {darkMode ? <Sun /> : <Moon />}
    </button>
  );
};

export default ThemeToggle;
