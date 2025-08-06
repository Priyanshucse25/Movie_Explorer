
// === src/pages/SearchResults.jsx ===
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { searchMovies } from '../utils/api';
import Spinner from '../components/Spinner';
import MovieCard from '../components/MovieCard';

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const SearchResults = () => {
  const query = useQuery().get('query');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      try {
        const data = await searchMovies(query);
        setResults(data.results);
      } catch (error) {
        console.error('Error fetching search results', error);
      }
      setLoading(false);
    };
    fetchResults();
  }, [query]);

  return (
    <div className={`px-4 sm:px-6 md:px-8 max-w-7xl mx-auto ${darkMode ? 'text-white' : 'text-black'}`}>
      <h2 className="text-2xl font-bold my-4">Search Results for "{query}"</h2>
      {loading ? (
        <Spinner />
      ) : results.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} darkMode={darkMode} />
          ))}
        </div>
      ) : (
        <p className="text-center text-lg">No results found.</p>
      )}
    </div>
  );
};

export default SearchResults;