// === src/pages/Home.jsx ===
import { useEffect, useState } from 'react';
import { fetchPopularMovies, fetchMoviesByGenre } from '../utils/api';
import MovieCard from '../components/MovieCard';
import Spinner from '../components/Spinner';
import GenreFilter from '../components/GenreFilter';
import { useMovieContext } from '../context/MovieContext';

const Home = () => {
  const { genres, selectedGenre, setSelectedGenre } = useMovieContext();
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      try {
        const data = selectedGenre
          ? await fetchMoviesByGenre(selectedGenre, page)
          : await fetchPopularMovies(page);

        setMovies((prev) => (page === 1 ? data.results : [...prev, ...data.results]));
      } catch (error) {
        console.error('Error loading movies', error);
      }
      setIsLoading(false);
    };
    fetchMovies();
  }, [selectedGenre, page]);

  useEffect(() => {
    setPage(1);
  }, [selectedGenre]);

  return (
    <div className="px-4 sm:px-6 md:px-8 max-w-7xl mx-auto">
      <GenreFilter
        genres={genres}
        selectedGenre={selectedGenre}
        setSelectedGenre={setSelectedGenre}
        darkMode={darkMode}
      />
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} darkMode={darkMode} />
        ))}
      </div>
      {isLoading && <Spinner />}
      {!isLoading && (
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setPage((prev) => prev + 1)}
            className="px-4 py-2 text-sm sm:text-base bg-blue-600 text-white rounded-md"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;