import { API_BASE_URL, API_KEY, DISNEY_PROVIDER_ID, NETFLIX_PROVIDER_ID, CHRISTMAS_KEYWORD_ID } from '../constants';
import { Movie, Favorite, MovieDetails, SeasonDetails } from '../types';

interface TmdbResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
}

const fetchFromTmdb = async <T,>(endpoint: string, params: Record<string, string | number> = {}): Promise<T> => {
  const urlParams = new URLSearchParams({
    api_key: API_KEY,
    ...params,
  });
  const url = `${API_BASE_URL}/${endpoint}?${urlParams.toString()}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.status_message || 'Failed to fetch data from TMDb');
    }
    return response.json();
  } catch (error) {
    console.error(`TMDb API Error fetching ${endpoint}:`, error);
    throw error;
  }
};

export const getHomePageContent = async (page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('movie/popular', { page });
  return data.results.map(movie => ({ ...movie, media_type: 'movie' }));
};

export const getNewReleases = async (page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('movie/now_playing', { page });
  return data.results.map(movie => ({ ...movie, media_type: 'movie' }));
};

export const getMustWatchSeries = async (page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('tv/popular', { page });
  return data.results.map(tv => ({ ...tv, media_type: 'tv' }));
};

export const getDisneyContent = async (page: number = 1, genreId?: number | null): Promise<Movie[]> => {
    const params: Record<string, string | number> = {
        page,
        with_watch_providers: DISNEY_PROVIDER_ID,
        watch_region: 'US'
    };
    if (genreId) {
        params.with_genres = genreId;
    }
    const data = await fetchFromTmdb<TmdbResponse>('discover/movie', params);
    return data.results.map(movie => ({...movie, media_type: 'movie'}));
}

export const getNetflixContent = async (page: number = 1, genreId?: number | null): Promise<Movie[]> => {
    const params: Record<string, string | number> = {
        page,
        with_watch_providers: NETFLIX_PROVIDER_ID,
        watch_region: 'US'
    };
    if (genreId) {
        params.with_genres = genreId;
    }
    const data = await fetchFromTmdb<TmdbResponse>('discover/movie', params);
    return data.results.map(movie => ({...movie, media_type: 'movie'}));
}

export const getChristmasContent = async (page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('discover/movie', {
    page,
    with_keywords: CHRISTMAS_KEYWORD_ID,
    sort_by: 'popularity.desc',
  });
  return data.results.map(movie => ({ ...movie, media_type: 'movie' }));
};

export const getHiddenGems = async (page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('discover/movie', {
    page,
    sort_by: 'popularity.asc',
    'vote_count.gte': 100,
    'vote_average.gte': 7,
  });
  return data.results.map(movie => ({ ...movie, media_type: 'movie' }));
};

export const getTopRated = async (page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('movie/top_rated', { page });
  return data.results.map(movie => ({ ...movie, media_type: 'movie' }));
};

export const searchMedia = async (query: string, page: number = 1): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>('search/multi', { query, page });
  // Filter out people from search results
  return data.results.filter(item => item.media_type === 'movie' || item.media_type === 'tv');
};

export const getRecommendations = async (id: number, type: 'movie' | 'tv'): Promise<Movie[]> => {
  const data = await fetchFromTmdb<TmdbResponse>(`${type}/${id}/recommendations`);
  return data.results;
};

export const getMediaDetails = async (id: number, type: 'movie' | 'tv'): Promise<MovieDetails> => {
    const data = await fetchFromTmdb<MovieDetails>(`${type}/${id}`);
    return { ...data, media_type: type };
};

export const getSeasonDetails = async (tvId: number, seasonNumber: number): Promise<SeasonDetails> => {
    return await fetchFromTmdb<SeasonDetails>(`tv/${tvId}/season/${seasonNumber}`);
};