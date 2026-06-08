import { useInfiniteQuery } from '@tanstack/react-query';
import { getPopularMovies } from '../api/movies';
import type { Movie, PaginatedResponse } from '../types/movie';

export const movieKeys = {
  all: ['movies'] as const,
  popular: () => [...movieKeys.all, 'popular'] as const,
};

const useMovies = () => {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  } = useInfiniteQuery<PaginatedResponse<Movie>>({
    queryKey: movieKeys.popular(),
    queryFn: ({ pageParam }: { pageParam?: unknown }) => getPopularMovies(Number(pageParam ?? 1)),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    initialPageParam: 1,
  })
  return {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
  };
};

export default useMovies;
