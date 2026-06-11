import { useQuery } from "@tanstack/react-query";
import useFavoriteStore from "../store/useFavoriteStore";
import { getMoviesByIds } from "../api/movies";

const useGetFavoriteMovies = () => {
  const { favoriteIds } = useFavoriteStore();

  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useQuery({
    queryKey: ['favoriteMovies', favoriteIds],
    queryFn: () => getMoviesByIds(favoriteIds),
    enabled: favoriteIds.length > 0, // Only run if there are favorite IDs
  });

  return {
    data,
    isLoading,
    isError,
    refetch,
  };
}

export default useGetFavoriteMovies;