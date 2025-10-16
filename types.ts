export interface Movie {
  id: number;
  title?: string; // For movies
  name?: string; // For TV shows
  poster_path: string | null;
  release_date?: string; // For movies
  first_air_date?: string; // For TV shows
  vote_average: number;
  overview: string;
  media_type: 'movie' | 'tv';
}

export type ViewType = 'new' | 'series' | 'gems' | 'top' | 'home' | 'disney' | 'netflix' | 'christmas';

export interface View {
  id: ViewType;
  label: string;
}

export interface Favorite {
    id: number;
    type: 'movie' | 'tv';
}

// --- Added for Movie Details Modal ---
export interface Genre {
  id: number;
  name: string;
}

export interface Season {
  air_date: string;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string;
  season_number: number;
}

export interface Episode {
  id: number;
  name: string;
  episode_number: number;
  air_date: string;
}

export interface MovieDetails extends Movie {
  genres: Genre[];
  runtime?: number; // For movies
  episode_run_time?: number[]; // For TV shows
  number_of_seasons?: number;
  number_of_episodes?: number;
  seasons?: Season[];
}

export interface SeasonDetails extends Season {
    episodes: Episode[];
}
// ------------------------------------