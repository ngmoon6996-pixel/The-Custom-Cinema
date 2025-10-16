import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FilterBar from './components/FilterBar';
import MovieList from './components/MovieList';
import MovieDetailsModal from './components/MovieDetailsModal';
import GenreFilter from './components/GenreFilter';
import { Movie, ViewType } from './types';
import { VIEWS, GENRES } from './constants';
import * as tmdbService from './services/tmdbService';
import { useLocalStorage } from './hooks/useLocalStorage';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('home');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState<number>(1);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedQuery, setDebouncedQuery] = useState<string>('');
  const [favorites, setFavorites] = useLocalStorage<{id: number, type: 'movie' | 'tv'}[]>('favorites', []);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [selectedGenre, setSelectedGenre] = useState<number | null>(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);
  
  useEffect(() => {
    const fetchInitialData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        let data: Movie[];
        if (debouncedQuery) {
          data = await tmdbService.searchMedia(debouncedQuery, 1);
        } else {
          switch (activeView) {
            case 'home':
              data = await tmdbService.getHomePageContent(1);
              break;
            case 'new':
              data = await tmdbService.getNewReleases(1);
              break;
            case 'series':
              data = await tmdbService.getMustWatchSeries(1);
              break;
            case 'disney':
                data = await tmdbService.getDisneyContent(1, selectedGenre);
                break;
            case 'netflix':
                data = await tmdbService.getNetflixContent(1, selectedGenre);
                break;
            case 'christmas':
                data = await tmdbService.getChristmasContent(1);
                break;
            case 'gems':
              data = await tmdbService.getHiddenGems(1);
              break;
            case 'top':
              data = await tmdbService.getTopRated(1);
              break;
            default:
              data = [];
          }
        }
        setMovies(data);
        setPage(1);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchInitialData();
  }, [activeView, debouncedQuery, selectedGenre]);
  
  const handleToggleFavorite = (id: number, type: 'movie' | 'tv') => {
    setFavorites(prev => {
      const isFavorite = prev.some(fav => fav.id === id);
      if (isFavorite) {
        return prev.filter(fav => fav.id !== id);
      } else {
        return [...prev, { id, type }];
      }
    });
  };

  const handleViewChange = (view: ViewType) => {
    setSearchQuery('');
    setDebouncedQuery('');
    setActiveView(view);
    setPage(1);
    setMovies([]);
    setSelectedGenre(null); 
  };
  
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    if (query !== debouncedQuery) {
        setPage(1);
        setMovies([]);
    }
  };

  const handleGenreChange = (genreId: number | null) => {
    setSelectedGenre(genreId);
    setPage(1);
    setMovies([]);
  };

  const handleLoadMore = async () => {
    if (isLoadingMore) return;
    
    setIsLoadingMore(true);
    setError(null);
    const nextPage = page + 1;

    try {
      let data: Movie[];
      if (debouncedQuery) {
        data = await tmdbService.searchMedia(debouncedQuery, nextPage);
      } else {
        switch (activeView) {
          case 'home':
            data = await tmdbService.getHomePageContent(nextPage);
            break;
          case 'new':
            data = await tmdbService.getNewReleases(nextPage);
            break;
          case 'series':
            data = await tmdbService.getMustWatchSeries(nextPage);
            break;
          case 'disney':
            data = await tmdbService.getDisneyContent(nextPage, selectedGenre);
            break;
          case 'netflix':
            data = await tmdbService.getNetflixContent(nextPage, selectedGenre);
            break;
          case 'christmas':
            data = await tmdbService.getChristmasContent(nextPage);
            break;
          case 'gems':
            data = await tmdbService.getHiddenGems(nextPage);
            break;
          case 'top':
            data = await tmdbService.getTopRated(nextPage);
            break;
          default:
            data = [];
        }
      }
      
      setMovies(prevMovies => [...prevMovies, ...data]);
      setPage(nextPage);

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoadingMore(false);
    }
  };
  
  const handleSelectMovie = (movie: Movie) => {
      setSelectedMovie(movie);
  }

  const handleCloseModal = () => {
      setSelectedMovie(null);
  }

  const isSearching = debouncedQuery.length > 0;
  const currentViewLabel = VIEWS.find(v => v.id === activeView)?.label || 'Search';
  const listTitle = isSearching ? `Search results for "${debouncedQuery}"` : currentViewLabel;

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans">
      <Header
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
      />
      <FilterBar 
        views={VIEWS}
        activeView={activeView}
        onViewChange={handleViewChange}
        isSearching={isSearching}
      />
      <main className="container mx-auto px-4 pb-8">
        {(activeView === 'disney' || activeView === 'netflix') && !isSearching && (
            <GenreFilter 
                genres={GENRES}
                selectedGenre={selectedGenre}
                onGenreChange={handleGenreChange}
            />
        )}
        <MovieList
          movies={movies}
          isLoading={isLoading}
          error={error}
          favorites={favorites}
          onToggleFavorite={handleToggleFavorite}
          onMovieSelect={handleSelectMovie}
          listTitle={listTitle}
          onLoadMore={handleLoadMore}
          isLoadingMore={isLoadingMore}
        />
      </main>
       {selectedMovie && (
        <MovieDetailsModal
          movie={selectedMovie}
          onClose={handleCloseModal}
          isFavorite={favorites.some(fav => fav.id === selectedMovie.id)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
      <footer className="text-center py-4 mt-8 text-gray-500 text-sm">
        <p>Powered by The Movie Database (TMDb) API</p>
      </footer>
    </div>
  );
};

export default App;