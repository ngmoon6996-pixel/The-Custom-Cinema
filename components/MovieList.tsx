import React from 'react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieListProps {
  movies: Movie[];
  isLoading: boolean;
  error: string | null;
  favorites: { id: number; type: 'movie' | 'tv' }[];
  onToggleFavorite: (id: number, type: 'movie' | 'tv') => void;
  onMovieSelect: (movie: Movie) => void;
  listTitle: string;
  onLoadMore: () => void;
  isLoadingMore: boolean;
}

const MovieList: React.FC<MovieListProps> = ({ movies, isLoading, error, favorites, onToggleFavorite, onMovieSelect, listTitle, onLoadMore, isLoadingMore }) => {

  const isFavorited = (id: number) => favorites.some(fav => fav.id === id);

  if (isLoading) {
    return <div className="text-center text-gray-400 py-10">Loading titles...</div>;
  }

  if (error) {
    return <div className="text-center text-red-400 py-10">Error: {error}</div>;
  }
  
  if (movies.length === 0) {
    return <div className="text-center text-gray-400 py-10">No titles found for "{listTitle}".</div>;
  }

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {movies.map((movie) => (
          <MovieCard
            key={`${movie.id}-${movie.title}`}
            movie={movie}
            isFavorite={isFavorited(movie.id)}
            onToggleFavorite={onToggleFavorite}
            onClick={() => onMovieSelect(movie)}
          />
        ))}
      </div>
      <div className="flex justify-center mt-8">
        <button
          onClick={onLoadMore}
          disabled={isLoadingMore}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoadingMore ? 'Loading...' : 'Load More'}
        </button>
      </div>
    </>
  );
};

export default MovieList;
