// === src/components/GenreFilter.jsx ===
import { useMovieContext } from '../context/MovieContext';

const GenreFilter = () => {
  const { genres, selectedGenre, setSelectedGenre,darkMode } = useMovieContext();

  return (
    <div className="flex flex-wrap gap-2 py-4 justify-center sm:justify-start">
      <button
        onClick={() => setSelectedGenre(null)}
        className={`text-sm sm:text-base px-3 py-1 rounded-md border ${!selectedGenre ? 'bg-blue-600 text-white' : darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-black'}`}
      >
        All
      </button>
      {genres.map((genre) => (
        <button
          key={genre.id}
          onClick={() => setSelectedGenre(genre.id)}
          className={`text-sm sm:text-base px-3 py-1 rounded-md border ${selectedGenre === genre.id ? 'bg-blue-600 text-white' : darkMode ? 'bg-gray-700 text-white' : 'bg-gray-200 text-black'}`}
        >
          {genre.name}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;