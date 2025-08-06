// === src/components/Navbar.jsx ===
import { useMovieContext } from '../context/MovieContext';
import { useState } from 'react';
import { searchMovies } from '../utils/api';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;
    try {
      const data = await searchMovies(query);
      if (data.results.length > 0) {
        navigate(`/search?query=${encodeURIComponent(query)}`);
      } else {
        toast.info('No movies found');
      }
    } catch {
      toast.error('Search failed');
    }
    setQuery('');
    setMenuOpen(false);
  };
   return (
    <nav className={`p-4 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'}`}>
      <div className="flex w-full sm:w-auto justify-between items-center">
        <h1 className="text-xl font-bold cursor-pointer" onClick={() => navigate('/')}>🎬 Movie Explorer</h1>
        <button className="sm:hidden text-2xl" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      <div className={`w-full sm:w-auto ${menuOpen ? 'block' : 'hidden'} sm:flex sm:items-center gap-3`}>
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto mt-3 sm:mt-0">
          <input
            type="text"
            placeholder="Search..."
            className={`px-3 py-1 rounded-md border w-full sm:w-60 ${darkMode ? 'bg-gray-700 text-white' : ''}`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" className="px-3 py-1 bg-blue-600 text-white rounded-md">Search</button>
        </form>

        <button onClick={() => setDarkMode(!darkMode)} className="mt-3 sm:mt-0 px-3 py-1 border rounded-md">
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
