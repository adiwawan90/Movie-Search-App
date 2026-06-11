import React from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View, Dimensions, TouchableOpacity } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import theme, { colors } from '../theme';
import type { RootStackParamList } from '../navigation/RootNavigator';
import useMovieDetails from '../hooks/useMovieDetails';
import useFavoriteStore from '../hooks/useFavoriteStore';
import Ionicons from '@react-native-vector-icons/ionicons/static';
import FallbackIcon from '../components/FallbackIcon';
const { width, height } = Dimensions.get('window');

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Detail'>;

const DetailScreen: React.FC<DetailScreenProps> = ({ route }) => {
  const { movieId } = route.params;
  const { data, isLoading, isError } = useMovieDetails(movieId);
  const { isFavorite, addFavorite, removeFavorite } = useFavoriteStore();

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
              size={24}
              color={isFavorite(data.id) ? colors.error : colors.text.secondary}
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
    // padding: theme.spacing.md,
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
    lineHeight: 0,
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
    // backgroundColor: theme.colors.skeleton,
  }
});

export default DetailScreen;
