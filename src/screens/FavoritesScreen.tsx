import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import theme from '../theme';
import { useNavigation } from '@react-navigation/native';
import useGetFavoriteMovies from '../hooks/useGetFavoriteMovies';
import MovieCard from '../components/MovieCard';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/RootNavigator';
import { Movie } from '../types/movie';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Tabs'
>;

const FavoritesScreen: React.FC = () => {
  const { data: favoriteMovies } = useGetFavoriteMovies();
  console.log('Favorite Movies:', favoriteMovies);

  const navigation = useNavigation<HomeScreenNavigationProp>();
  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('Detail', { movieId: movie.id });
  }

  if (!favoriteMovies || favoriteMovies.length === 0) {
    return (
      <View style={styles.notFoundContainer}>
        <Text style={styles.notFoundText}>No Favorites Yet</Text>
        <Text style={styles.text}>Films you love will appear here.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteMovies}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={handleMoviePress} />
        )}
        contentContainerStyle={styles.list}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.background,
  },
  list: {
    paddingVertical: theme.spacing.md,
  },
  notFoundText: {
    ...theme.typography.heading,
    color: theme.colors.text.primary,
  },
  text: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginTop: theme.spacing.sm,
  },
});

export default FavoritesScreen;
