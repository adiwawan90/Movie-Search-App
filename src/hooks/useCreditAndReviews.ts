import { useQuery } from '@tanstack/react-query';
import { getMovieCredits, getMovieReviews } from '../api/movies';

export const useMovieCredits = (movieId: number) => {
  return useQuery({
    queryKey: ['movieCredits', movieId],
    queryFn: () => getMovieCredits(movieId),
    enabled: !!movieId,
  });
};

export const useMovieReviews = (movieId: number) => {
  return useQuery({
    queryKey: ['movieReviews', movieId],
    queryFn: () => getMovieReviews(movieId),
    enabled: !!movieId,
  });
};