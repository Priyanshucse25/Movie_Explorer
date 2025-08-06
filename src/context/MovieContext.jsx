// === src/context/MovieContext.jsx ===
import { createContext, useContext, useEffect, useState } from 'react';
import { fetchGenres } from '../utils/api';
import { toast } from 'react-toastify';

const MovieContext = createContext();

export const MovieProvider = ({ children }) => {
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const getGenres = async () => {
      try {
        const data = await fetchGenres();
        setGenres(data);
      } catch (error) {
        toast.error('Failed to fetch genres');
      }
    };
    getGenres();
  }, []);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  return (
    <MovieContext.Provider value={{ genres, selectedGenre, setSelectedGenre, darkMode, setDarkMode }}>
      {children}
    </MovieContext.Provider>
  );
};

export const useMovieContext = () => useContext(MovieContext);
