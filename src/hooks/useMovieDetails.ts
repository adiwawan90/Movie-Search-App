import { useQuery } from "@tanstack/react-query";
import { getMovieDetails } from "../api/movies";
import { MovieDatails } from "../types/movie";

const useMovieDetails = (movieId: number) => {
  const {
    data,
    isLoading,
    isError,
    refetch
  } = useQuery<MovieDatails, Error>({
    queryKey: ['movieDetails', movieId],
    queryFn: () => getMovieDetails(movieId),
    enabled: !!movieId,
  });

  return {
    data,
    isLoading,
    isError,
    refetch,
  };
}

export default useMovieDetails;