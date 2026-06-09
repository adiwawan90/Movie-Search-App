import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import theme from '../theme';
import type { Movie } from '../types/movie';
import useFavoriteStore from '../hooks/useFavoriteStore';
import { Ionicons } from '@react-native-vector-icons/ionicons';

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavoriteStore();

  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const handleFavoritePress = () => {
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie.id);
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(movie)}
      activeOpacity={0.7}>
      <Image
        source={posterUrl ? { uri: posterUrl } : undefined}
        style={styles.poster}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <Text style={styles.rating}>
          ⭐ {movie.vote_average.toFixed(1)} / 10
        </Text>
        <Text style={styles.releaseDate}>{movie.release_date}</Text>
      </View>
      <View style={{ justifyContent: 'flex-start' }}>
        <TouchableOpacity onPress={handleFavoritePress} style={{ padding: theme.spacing.sm }}>
          <Ionicons
            name={'heart'}
            size={24}
            color={isFavorite(movie.id) ? 'red' : 'gray'}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.md,
    marginHorizontal: theme.spacing.lg,
    marginVertical: theme.spacing.sm,
    padding: theme.spacing.md,
    ...theme.shadows.card,
  },
  poster: {
    width: 80,
    height: 120,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.skeleton,
  },
  info: {
    flex: 1,
    marginLeft: theme.spacing.md,
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.subheading,
    marginBottom: theme.spacing.xs,
  },
  rating: {
    ...theme.typography.body,
    color: theme.colors.rating,
    marginBottom: theme.spacing.xs,
  },
  releaseDate: {
    ...theme.typography.caption,
  },
});

export default MovieCard;
