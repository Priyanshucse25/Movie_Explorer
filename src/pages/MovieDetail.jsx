// === src/pages/MovieDetails.jsx ===
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchMovieDetails } from '../utils/api';
import Spinner from '../components/Spinner';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getMovie = async () => {
      try {
        const data = await fetchMovieDetails(id);
        setMovie(data);
      } catch (error) {
        console.error('Failed to fetch movie details');
      }
      setLoading(false);
    };
    getMovie();
  }, [id]);

  if (loading) return <Spinner />;
  if (!movie) return <p className="text-center">Movie not found</p>;

  const trailer = movie.videos.results.find((vid) => vid.type === 'Trailer' && vid.site === 'YouTube');

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          className="w-full md:w-1/3 rounded-lg shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{movie.title}</h1>
          <p className="mb-4">{movie.overview}</p>
          <p><strong>Genres:</strong> {movie.genres.map((g) => g.name).join(', ')}</p>
          <p><strong>Release Date:</strong> {movie.release_date}</p>
          <p><strong>Rating:</strong> ⭐ {movie.vote_average}</p>
        </div>
      </div>
      {trailer && (
        <div className="mt-6">
          <h2 className="text-xl font-semibold mb-2">Watch Trailer</h2>
          <iframe
            title="Trailer"
            width="100%"
            height="400"
            src={`https://www.youtube.com/embed/${trailer.key}`}
            frameBorder="0"
            allowFullScreen
            className="rounded-lg"
          ></iframe>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
