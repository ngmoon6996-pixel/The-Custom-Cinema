import { View } from './types';

export const API_KEY = 'c8d981bed90f8cec83726b982d27b3db'; // This is a public key for testing purposes. Replace with your own if needed.
export const API_BASE_URL = 'https://api.themoviedb.org/3';
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

export const NETFLIX_PROVIDER_ID = 8;
export const DISNEY_PROVIDER_ID = 337;
export const CHRISTMAS_KEYWORD_ID = 207317;

export const VIEWS: View[] = [
  { id: 'home', label: 'Home' },
  { id: 'new', label: 'New Releases' },
  { id: 'christmas', label: 'Christmas' },
  { id: 'series', label: 'Must-Watch Series' },
  { id: 'disney', label: 'Disney+' },
  { id: 'netflix', label: 'Netflix' },
  { id: 'gems', label: 'Hidden Gems' },
  { id: 'top', label: 'Top Rated' },
];

export const GENRES = [
    { id: 28, name: 'Action' },
    { id: 12, name: 'Adventure' },
    { id: 16, name: 'Animation' },
    { id: 35, name: 'Comedy' },
    { id: 80, name: 'Crime' },
    { id: 99, name: 'Documentary' },
    { id: 18, name: 'Drama' },
    { id: 10751, name: 'Family' },
    { id: 14, name: 'Fantasy' },
    { id: 36, name: 'History' },
    { id: 27, name: 'Horror' },
    { id: 10402, name: 'Music' },
    { id: 9648, name: 'Mystery' },
    { id: 10749, name: 'Romance' },
    { id: 878, name: 'Sci-Fi' },
    { id: 53, name: 'Thriller' },
    { id: 10752, name: 'War' },
    { id: 37, name: 'Western' },
];