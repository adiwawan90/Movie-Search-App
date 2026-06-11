import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import theme, { colors } from '../theme';
import type { Movie } from '../types/movie';
import useFavoriteStore from '../store/useFavoriteStore';
import { Ionicons } from '@react-native-vector-icons/ionicons';
import FallbackIcon from './FallbackIcon';

interface MovieCardProps {
  movie: Movie;
  onPress: (movie: Movie) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, onPress }) => {
  const { addFavorite, removeFavorite, isFavorite } = useFavoriteStore();

  const hasPoster = Boolean(movie.poster_path);

  const posterUrl = hasPoster
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const handleFavoritePress = () => {
    if (isFavorite(movie.id)) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie.id);
    }
  };

  const parsedDate = new Date(movie.release_date);
  const formattedDate = Number.isNaN(parsedDate.getTime())
    ? 'Unknown'
    : parsedDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(movie)}
      activeOpacity={0.7}
    >
      {
        hasPoster ? (
          <Image
            source={{ uri: posterUrl! }}
            style={styles.poster}
            resizeMode="cover"
          />
        ) : (
          <View style={[styles.poster, styles.fallbackContainer]}>
            <FallbackIcon width={40} height={40} color={theme.colors.secondary} />
          </View>
        )

      }
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>
        <View style={styles.infoRow} >
          <View style={styles.favWrapper}>
            <TouchableOpacity onPress={handleFavoritePress}>
              <Ionicons
                name={isFavorite(movie.id) ? 'heart' : 'heart-outline'}
                size={24}
                color={isFavorite(movie.id) ? colors.error : colors.text.secondary}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.releaseDate}>{formattedDate}</Text>
        </View>
      </View>
      <View style={styles.badge}>
        <Text style={styles.rating}>
          ⭐
        </Text>
        <Text style={styles.rating}>
          {movie.vote_average.toFixed(1)}
        </Text>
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
    maxWidth: 200,
  },
  rating: {
    ...theme.typography.body,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xs,
    fontWeight: '600',
  },
  releaseDate: {
    ...theme.typography.label,
    color: theme.colors.text.secondary,
    fontWeight: '600',
  },
  favWrapper: {
    justifyContent: 'flex-start',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  badge: {
    position: 'absolute',
    top: 0,
    right: theme.spacing.md,
    height: 52,
    width: 32,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.rating,
    paddingHorizontal: theme.spacing.xs,
    paddingVertical: theme.spacing.xs,
    borderBottomLeftRadius: theme.borderRadius.md,
    borderBottomRightRadius: theme.borderRadius.md,
  },
  fallbackContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.skeleton,
  }
});

export default MovieCard;
