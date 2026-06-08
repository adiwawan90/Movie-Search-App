import apiClient from './client';
import type { Movie, PaginatedResponse } from '../types/movie';

export const getPopularMovies = async (page: number = 1): Promise<PaginatedResponse<Movie>> => {
  const response = await apiClient.get<PaginatedResponse<Movie>>(
    `/movie/popular?page=${page}`,
  );
  return response.data;
};
