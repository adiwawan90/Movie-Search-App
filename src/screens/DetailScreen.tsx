import React, { useState } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View, Dimensions, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import theme, { colors } from '../theme';
import type { RootStackParamList } from '../navigation/RootNavigator';
import useMovieDetails from '../hooks/useMovieDetails';
import useFavoriteStore from '../store/useFavoriteStore';
import Ionicons from '@react-native-vector-icons/ionicons/static';
import FallbackIcon from '../components/FallbackIcon';
import { useMovieCredits, useMovieReviews } from '../hooks/useCreditAndReviews';
import { Ionicons as Icon } from '@react-native-vector-icons/ionicons';
const { width, height } = Dimensions.get('window');

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailScreen: React.FC<DetailScreenProps> = ({ route }) => {
  const { movieId } = route.params;
  const { data, isLoading, isError } = useMovieDetails(movieId);
  const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore();
  const { data: credits } = useMovieCredits(movieId);
  const { data: reviewsData } = useMovieReviews(movieId);

  const [showReviews, setShowReviews] = useState<boolean>(false);

  const formatRuntime = (minutes?: number) => {
    if (!minutes) return 'N/A';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  const handleFavoritePress = () => {
    if (isFavorite(movieId)) {
      removeFavorite(movieId);
    } else {
      addFavorite(movieId);
    }
  };

  const parsedDate = new Date(data?.release_date || '');
  const formattedDate = Number.isNaN(parsedDate.getTime())
    ? 'Unknown'
    : parsedDate.toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

  const backdropImage = () => {
    if (data?.backdrop_path) {
      return `https://image.tmdb.org/t/p/w1280${data.backdrop_path}`;
    }
    if (data?.poster_path) {
      return `https://image.tmdb.org/t/p/w1280${data.poster_path}`;
    }
    return null;
  }

  const cast = credits?.cast.slice(0, 10) || [];
  const reviews = reviewsData?.results || [];
  const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

  if (isLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.secondary} />
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Error fetching movie details</Text>
      </View>
    );
  }

  if (!data) {
    return (
      <View style={styles.center}>
        <Text style={styles.text}>Failed to load the movie</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      bounces={false}
      contentInsetAdjustmentBehavior="automatic"
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.imageContainer}>
        {
          backdropImage() ? (
            <Image
              source={{ uri: backdropImage() || undefined }}
              style={styles.backdrop}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.fallbackContainer}>
              <FallbackIcon width={width / 2} height={width / 2} color={theme.colors.secondary} />
              <Text style={styles.caption}>No image available</Text>
            </View>
          )
        }

      </View>
      <View style={styles.detailsContainer}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{data.title}</Text>
          <TouchableOpacity onPress={handleFavoritePress}>
            <Ionicons
              name={isFavorite(data.id) ? 'heart' : 'heart-outline'}
              size={32}
              color={isFavorite(data.id) ? colors.error : colors.text.inverse}
            />
          </TouchableOpacity>
        </View>
        <View style={styles.runtimeContainer}>
          <View style={styles.runtime}>
            <Ionicons
              name='time-outline'
              size={14}
              color={colors.text.secondary}
            />
            <Text style={styles.label}>{formatRuntime(data.runtime)}</Text>
          </View>
          <View style={styles.rating}>
            <Text style={styles.caption}>
              ⭐
            </Text>
            <Text style={styles.label}>
              {data.vote_average.toFixed(1)}
            </Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <View style={[styles.column, { flex: 2 / 5 }]}>
            <Text style={styles.subheaderText}>Release Date</Text>
            <Text style={styles.label}>{formattedDate}</Text>
          </View>
          <View style={[styles.column, { flex: 3 / 5 }]}>
            <Text style={styles.subheaderText}>Genres</Text>
            <View style={styles.genres}>
              {
                data.genres.map((genre) => (
                  <View style={styles.chip} key={genre.id}>
                    <Text key={genre.id} style={styles.caption}>{genre.name}</Text>
                  </View>
                ))
              }
            </View>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={{ paddingVertical: theme.spacing.md, gap: theme.spacing.md }}>
          <Text style={styles.subheaderText}>Synopsis</Text>
          <Text style={styles.label}>{data.overview}</Text>
        </View>
        <View style={styles.divider} />
        <View style={[styles.titleContainer, { paddingVertical: theme.spacing.md }]}>
          <Text style={styles.subheaderText}>Cast</Text>
          <TouchableOpacity onPress={() => { }}>
            <Text style={styles.subheaderText}>See all</Text>
          </TouchableOpacity>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.castContainer}>
          {cast.map((actor) => (
            <View key={actor.id} style={styles.castItemContainer}>
              {actor.profile_path ? (
                <Image
                  source={{ uri: `${IMAGE_BASE_URL}${actor.profile_path}` }}
                  style={styles.castImage}
                />
              ) : (
                <View style={[styles.castImage, styles.castImageFallback]}>
                  <Icon name="person" size={32} color={theme.colors.secondary} />
                </View>
              )}
              <Text style={styles.castName} numberOfLines={2}>{actor.name}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Reviews */}
        <View style={[styles.titleContainer, { paddingVertical: theme.spacing.md }]}>
          <Text style={styles.subheaderText}>Reviews</Text>
          <TouchableOpacity onPress={() => setShowReviews(!showReviews)} style={styles.seeAllReview}>
            <Text style={styles.subheaderText}>See Review</Text>
            {showReviews && <Icon name="chevron-down" size={20} color={colors.text.inverse} />}
            {!showReviews && <Icon name="chevron-forward" size={20} color={colors.text.inverse} />}
          </TouchableOpacity>
        </View>
        {
          reviews.length > 0 && showReviews && (
            reviews.map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <View style={styles.reviewHeader}>
                  <View style={styles.reviewAuthorInfo}>
                    <Icon name="person-circle-outline" size={24} color={theme.colors.primary} />
                    <Text style={styles.reviewAuthor}>{review.author}</Text>
                  </View>
                  {review.author_details?.rating && (
                    <View style={styles.rating}>
                      <Icon name="star" size={12} color={colors.rating} />
                      <Text style={styles.ratingTextBadge}>{review.author_details.rating}</Text>
                    </View>
                  )}
                </View>
                <Text style={styles.reviewContent} numberOfLines={5}>
                  {review.content}
                </Text>
                <Text style={styles.reviewDate}>
                  {new Date(review.created_at).toLocaleDateString()}
                </Text>
              </View>
            ))
          )
        }
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  text: {
    ...theme.typography.subheading,
    color: theme.colors.text.secondary,
  },
  subheaderText: {
    ...theme.typography.subheading,
    color: theme.colors.text.inverse,
  },
  caption: {
    ...theme.typography.caption,
  },
  label: {
    ...theme.typography.label
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
  imageContainer: {
    position: 'relative',
    alignItems: 'center',
    height: height * 0.5,
  },
  backdrop: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.border,
  },
  detailsContainer: {
    width: '100%',
    height: '100%',
    marginTop: -theme.spacing.md,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    padding: theme.spacing.xl,
    backgroundColor: theme.colors.primary,
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  runtimeContainer: {
    flexDirection: 'row',
    alignContent: 'center',
    gap: 32,
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  title: {
    ...theme.typography.heading,
    color: theme.colors.text.inverse,
    width: width - theme.spacing.md * 6,
  },
  runtime: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: theme.colors.secondary,
  },
  column: {
    flexDirection: 'column',
    gap: 4,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 4,
    paddingHorizontal: 6,
    backgroundColor: theme.colors.border,
    borderRadius: 12,
  },
  row: {
    marginVertical: theme.spacing.md,
    flexDirection: 'row'
  },
  genres: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8
  },
  fallbackContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    height: height * 0.5,
  },
  // cast
  castContainer: {
    flexDirection: 'row',
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    maxHeight: 120,
  },
  castItemContainer: {
    width: 100,
    marginRight: theme.spacing.md,
    alignItems: 'center',
    height: 'auto',
  },
  castImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginBottom: theme.spacing.xs,
    backgroundColor: theme.colors.border,
  },
  castImageFallback: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#E0E0E0',
  },
  castName: {
    ...theme.typography.body,
    fontWeight: 'bold',
    textAlign: 'center',
    color: theme.colors.text.secondary,
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.secondary,
    fontStyle: 'italic',
    marginTop: theme.spacing.xs,
  },
  // reviews
  reviewCard: {
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderRadius: 12,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  reviewHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  reviewAuthorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewAuthor: {
    ...theme.typography.body,
    marginLeft: 8,
  },
  ratingTextBadge: {
    color: theme.colors.text.primary,
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  reviewContent: {
    ...theme.typography.body,
    color: theme.colors.secondary,
    lineHeight: 20,
    marginBottom: theme.spacing.sm,
  },
  reviewDate: {
    ...theme.typography.body,
    fontSize: 12,
    color: theme.colors.secondary,
    textAlign: 'right',
  },
  seeAllReview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4
  }
});

export default DetailScreen;
