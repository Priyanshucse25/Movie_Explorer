// === src/components/MovieCard.jsx ===
import { Link } from 'react-router-dom';

const MovieCard = ({ movie, darkMode }) => {
  return (
    <div className={`${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'} shadow-md rounded-lg overflow-hidden transition-all duration-300`}>
      <Link to={`/movie/${movie.id}`} className="block">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full h-64 sm:h-72 object-cover"
        />
        <div className="p-3 sm:p-4">
          <h2 className="text-base sm:text-lg font-semibold mb-1 line-clamp-1">{movie.title}</h2>
          <p className="text-xs sm:text-sm">⭐ {movie.vote_average} | 🗓 {movie.release_date}</p>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;