import React from 'react';
import { Movie } from '../types';
import { IMAGE_BASE_URL } from '../constants';
import StarIcon from './icons/StarIcon';
import HeartIcon from './icons/HeartIcon';
import FilmIcon from './icons/FilmIcon';
import TvIcon from './icons/TvIcon';

interface MovieCardProps {
  movie: Movie;
  isFavorite: boolean;
  onToggleFavorite: (id: number, type: 'movie' | 'tv') => void;
  onClick: () => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, isFavorite, onToggleFavorite, onClick }) => {
  const title = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;
  const year = releaseDate ? new Date(releaseDate).getFullYear() : 'N/A';
  const posterUrl = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : 'https://picsum.photos/500/750?grayscale';

  const mediaType = movie.media_type || (movie.title ? 'movie' : 'tv');

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    onToggleFavorite(movie.id, mediaType);
  };
    
  return (
    <div 
        className="bg-gray-800 rounded-lg overflow-hidden group transform hover:-translate-y-1 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl hover:shadow-cyan-500/30 cursor-pointer"
        onClick={onClick}
    >
        <div className="relative">
            <img src={posterUrl} alt={title} className="w-full h-auto object-cover aspect-[2/3]" loading="lazy" />
            <div className="absolute top-0 right-0 p-2 z-10">
                <button
                    onClick={handleFavoriteClick}
                    className={`p-2 rounded-full transition-colors duration-300 ${isFavorite ? 'text-red-500 bg-white/20' : 'text-white bg-black/40 hover:text-red-400'}`}
                    aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                >
                    <HeartIcon isFilled={isFavorite} />
                </button>
            </div>
             <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4 text-white">
                <h3 className="text-lg font-bold truncate">{title}</h3>
                <div className="flex justify-between items-center mt-1 text-sm">
                    <span className="text-gray-300">{year}</span>
                    <div className="flex items-center space-x-1">
                        <StarIcon className="text-yellow-400" />
                        <span>{movie.vote_average.toFixed(1)}</span>
                        {mediaType === 'movie' ? <FilmIcon className="w-5 h-5 ml-2" /> : <TvIcon className="w-5 h-5 ml-2"/>}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
};

export default MovieCard;
