import apiClient from './client';
import type { Movie, MovieDatails, PaginatedResponse } from '../types/movie';

export const getPopularMovies = async (page: number = 1): Promise<PaginatedResponse<Movie>> => {
  const response = await apiClient.get<PaginatedResponse<Movie>>(
    `/movie/popular?page=${page}`,
  );
  return response.data;
};

export const getMovieDetails = async (movieId: number): Promise<MovieDatails> => {
  const response = await apiClient.get<MovieDatails>(`/movie/${movieId}`);
  return response.data;
};

export const searchMovies = async (query: string, page: number = 1): Promise<PaginatedResponse<Movie>> => {
  const response = await apiClient.get<PaginatedResponse<Movie>>(
    `/search/movie?query=${encodeURIComponent(query)}&page=${page}`,
  );
  return response.data;
};

export const getMoviesByIds = async (ids: number[]): Promise<Movie[]> => {
  const moviePromises = ids.map(id => getMovieDetails(id));
  return Promise.all(moviePromises);
};
