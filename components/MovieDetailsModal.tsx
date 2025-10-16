import React, { useState, useEffect } from 'react';
import { Movie, MovieDetails, Season, SeasonDetails } from '../types';
import * as tmdbService from '../services/tmdbService';
import { IMAGE_BASE_URL } from '../constants';
import CloseIcon from './icons/CloseIcon';
import HeartIcon from './icons/HeartIcon';
import StarIcon from './icons/StarIcon';
import LoadingSpinner from './icons/LoadingSpinner';

interface MovieDetailsModalProps {
  movie: Movie;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number, type: 'movie' | 'tv') => void;
}

const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({ movie, onClose, isFavorite, onToggleFavorite }) => {
  const [details, setDetails] = useState<MovieDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // State for Series
  const [selectedSeason, setSelectedSeason] = useState<string>('');
  const [selectedEpisode, setSelectedEpisode] = useState<string>('');
  const [seasonDetails, setSeasonDetails] = useState<SeasonDetails | null>(null);

  // State for Video Player
  const [selectedServer, setSelectedServer] = useState<'vidsrc' | 'embedapi' | '2embed'>('vidsrc');
  const [showPlayer, setShowPlayer] = useState(false);
  const [playerUrl, setPlayerUrl] = useState('');
  const [isPlayerLoading, setIsPlayerLoading] = useState(false);


  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!movie) return;
      setIsLoading(true);
      setError(null);
      try {
        const data = await tmdbService.getMediaDetails(movie.id, movie.media_type);
        setDetails(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load details.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDetails();
  }, [movie]);
  
  useEffect(() => {
    const fetchSeasonDetails = async () => {
        if (details?.media_type === 'tv' && selectedSeason) {
            const seasonData = await tmdbService.getSeasonDetails(details.id, parseInt(selectedSeason));
            setSeasonDetails(seasonData);
            setSelectedEpisode(''); // Reset episode on season change
        }
    };
    fetchSeasonDetails();
  }, [selectedSeason, details]);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite(movie.id, movie.media_type);
  };
  
  const handleWatchClick = () => {
    if (!details) return;

    const isTv = details.media_type === 'tv';
    let url = '';

    if (selectedServer === 'vidsrc') {
        if (isTv) {
            if (!selectedSeason || !selectedEpisode) {
                alert("Please select a season and episode.");
                return;
            }
            url = `https://vidsrc-embed.ru/embed/tv?tmdb=${details.id}&season=${selectedSeason}&episode=${selectedEpisode}`;
        } else {
            url = `https://vidsrc-embed.ru/embed/movie?tmdb=${details.id}`;
        }
        window.open(url, '_blank');
        return;
    } 
    
    // Handle embeddable servers
    if (selectedServer === 'embedapi') {
        const base = 'https://player.embed-api.stream/';
        const params = new URLSearchParams({ id: details.id.toString() });

        if (isTv) {
            if (!selectedSeason || !selectedEpisode) {
                alert("Please select a season and episode.");
                return;
            }
            params.append('s', selectedSeason);
            params.append('e', selectedEpisode);
        }
        
        url = `${base}?${params.toString()}`;

    } else if (selectedServer === '2embed') {
        if (isTv) {
            if (!selectedSeason || !selectedEpisode) {
                alert("Please select a season and episode.");
                return;
            }
            url = `https://www.2embed.cc/embedtv/${details.id}&s=${selectedSeason}&e=${selectedEpisode}`;
        } else {
            url = `https://www.2embed.cc/embed/${details.id}`;
        }
    }

    setPlayerUrl(url);
    setIsPlayerLoading(true);
    setShowPlayer(true);
  };

  const handleBackToDetails = () => {
      setShowPlayer(false);
      setPlayerUrl('');
  }


  const renderPlayer = () => (
    <div className="p-4 md:p-6">
      <button onClick={handleBackToDetails} className="mb-4 flex items-center gap-2 text-cyan-400 hover:text-cyan-300 transition-colors">
         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Back to Details
      </button>
      <div className="aspect-video w-full bg-black rounded-lg relative flex items-center justify-center">
        {isPlayerLoading && (
            <div className="absolute inset-0 flex items-center justify-center z-0">
                <LoadingSpinner />
            </div>
        )}
        <iframe
          src={playerUrl}
          title="Video Player"
          className={`w-full h-full relative z-10 transition-opacity duration-300 ${isPlayerLoading ? 'opacity-0' : 'opacity-100'}`}
          frameBorder="0"
          allowFullScreen
          onLoad={() => setIsPlayerLoading(false)}
        ></iframe>
      </div>
    </div>
  );

  const renderDetails = () => {
    if (isLoading) return <div className="text-center p-8 flex items-center justify-center h-96"><LoadingSpinner /></div>;
    if (error) return <div className="text-center p-8 text-red-400">Error: {error}</div>;
    if (!details) return <div className="text-center p-8">No details available.</div>;

    const title = details.title || details.name;
    const posterUrl = details.poster_path ? `${IMAGE_BASE_URL}${details.poster_path}` : 'https://picsum.photos/500/750?grayscale';
    
    return (
       <div className="p-6 md:p-8">
            <div className="md:flex md:space-x-8">
                <div className="md:w-1/3 flex-shrink-0">
                    <img src={posterUrl} alt={title} className="rounded-lg w-full shadow-lg" />
                </div>
                <div className="md:w-2/3 mt-6 md:mt-0">
                    <h2 className="text-3xl lg:text-4xl font-bold">{title}</h2>
                    <p className="text-gray-400 mt-2">ID: {details.id}</p>

                    <div className="my-4 space-y-4">
                        {/* Server Selection */}
                        <div className="space-y-2">
                           <p className="font-semibold text-gray-300">Choose Server:</p>
                           <div className="flex flex-wrap gap-2">
                               <button onClick={() => setSelectedServer('vidsrc')} className={`px-4 py-2 text-sm rounded-md transition-colors ${selectedServer === 'vidsrc' ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>VidSrc</button>
                               <button onClick={() => setSelectedServer('embedapi')} className={`px-4 py-2 text-sm rounded-md transition-colors ${selectedServer === 'embedapi' ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>Embed API</button>
                               <button onClick={() => setSelectedServer('2embed')} className={`px-4 py-2 text-sm rounded-md transition-colors ${selectedServer === '2embed' ? 'bg-cyan-600 text-white' : 'bg-gray-700 hover:bg-gray-600'}`}>2embed.cc</button>
                           </div>
                        </div>

                        {/* Series Selection */}
                        {details.media_type === 'tv' && details.seasons && (
                            <div className="flex flex-col sm:flex-row gap-2">
                                <select value={selectedSeason} onChange={e => setSelectedSeason(e.target.value)} className="bg-gray-700 p-2 rounded-md w-full">
                                    <option value="">Select Season</option>
                                    {details.seasons.filter(s => s.season_number > 0).map(s => <option key={s.id} value={s.season_number}>{s.name}</option>)}
                                </select>
                                <select value={selectedEpisode} onChange={e => setSelectedEpisode(e.target.value)} className="bg-gray-700 p-2 rounded-md w-full" disabled={!selectedSeason}>
                                    <option value="">Select Episode</option>
                                    {seasonDetails?.episodes.map(ep => <option key={ep.id} value={ep.episode_number}>{ep.episode_number}. {ep.name}</option>)}
                                </select>
                            </div>
                        )}
                    </div>
                    
                    <button 
                        onClick={handleWatchClick} 
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
                    >
                        Watch Now
                    </button>
                    
                    <p className="text-gray-300 leading-relaxed my-6">{details.overview}</p>
                    
                     <button
                        onClick={handleFavoriteClick}
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-colors duration-300 ${isFavorite ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'}`}
                    >
                        <HeartIcon isFilled={isFavorite} className="w-6 h-6" />
                        <span>{isFavorite ? 'Favorited' : 'Add to Favorites'}</span>
                    </button>
                </div>
            </div>
       </div>
    )
  }
  
  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-gray-900 rounded-xl shadow-2xl shadow-black/40 w-full max-w-4xl max-h-[90vh] overflow-y-auto relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors z-20 p-2 rounded-full bg-black/20 hover:bg-black/40"
          aria-label="Close modal"
        >
          <CloseIcon className="w-6 h-6" />
        </button>
        {showPlayer ? renderPlayer() : renderDetails()}
      </div>
    </div>
  );
};

export default MovieDetailsModal;