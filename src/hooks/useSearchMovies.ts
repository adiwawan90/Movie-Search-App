import { useInfiniteQuery } from "@tanstack/react-query";
import { searchMovies } from "../api/movies";
import type { Movie, PaginatedResponse } from "../types/movie";

const useSearchMovies = (query: string) => {
  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isSuccess,
  } = useInfiniteQuery<PaginatedResponse<Movie>>({
    queryKey: ['searchMovies', query],
    queryFn: ({ pageParam }: { pageParam?: unknown }) => searchMovies(query, Number(pageParam ?? 1)),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.total_pages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    enabled: query.trim().length > 0, // Only run if there's a search query
    initialPageParam: 1,
  });

  return {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    refetch,
    isSuccess,
  }
}

export default useSearchMovies;