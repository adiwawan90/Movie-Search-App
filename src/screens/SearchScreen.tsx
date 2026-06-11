import React, { useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import theme from '../theme';
import { Ionicons as Icon } from '@react-native-vector-icons/ionicons';
import MovieCard from '../components/MovieCard';
import useRecentSearchesStore from '../hooks/useRecentSearchesStore';
import useSearchMovies from '../hooks/useSearchMovies';
import { Movie } from '../types/movie';
import { RootStackParamList } from '../navigation/RootNavigator';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';

type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Tabs'
>;

const SearchScreen: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [isActiveQuery, setIsActiveQuery] = useState<string>('');
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const inputRef = useRef<TextInput>(null);
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const { recentSearches, addSearch, clearSearches } = useRecentSearchesStore();
  const {
    data,
    isLoading,
    isFetchingNextPage,
    fetchNextPage,
    hasNextPage,
    isSuccess,
  } = useSearchMovies(isActiveQuery);

  const handleClearSearch = () => {
    setInputText('');
    setIsActiveQuery('');
    inputRef.current?.focus();
  };


  const handleSearchSubmit = (query: string) => {
    const trimmedQuery = query.trim();
    if (!trimmedQuery) return;

    Keyboard.dismiss();
    setIsActiveQuery(trimmedQuery);
    addSearch(trimmedQuery);
    setIsFocused(false);
  };

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  const handleMoviePress = (movie: Movie) => {
    navigation.navigate('Detail', { movieId: movie.id });
  };

  const movies = data ? data.pages.flatMap(page => page.results) : [];

  const renderRecentSearches = () => {
    if (recentSearches.length === 0) return null;

    return (
      <View style={styles.recentSearchesContainer}>
        <View style={styles.recentSearchesHeader}>
          <Text style={styles.textRecent}>Recent Searches</Text>
          <TouchableOpacity onPress={clearSearches}>
            <Text style={styles.textRecent}>Clear All</Text>
          </TouchableOpacity>
        </View>
        {recentSearches.map((search, index) => (
          <TouchableOpacity key={index} onPress={() => handleSearchSubmit(search)}>
            <Text style={styles.text}>{search}</Text>
          </TouchableOpacity>
        ))}
      </View>
    )
  };

  const renderEmptyState = () => {
    if (isLoading || !isSuccess) return null;
    if (movies.length > 0) return null;

    return (
      <View style={styles.centerContainer}>
        <Icon name="search-outline" size={64} color={theme.colors.secondary} />
        <Text style={styles.notFoundText}>No results found for "{isActiveQuery}"</Text>
      </View>
    );
  };

  const renderFooter = () => {
    if (!isFetchingNextPage) return null;
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="small" color={theme.colors.secondary} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchBarContainer}>
        <Icon name={"search"} size={24} color={theme.colors.secondary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search movies..."
          placeholderTextColor={theme.colors.text.secondary}
          value={inputText}
          onChangeText={setInputText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onSubmitEditing={(e) => handleSearchSubmit(e.nativeEvent.text)}
          ref={inputRef}
          returnKeyType="search"
          autoCorrect={false}
        />
        {inputText.length > 0 && (
          <TouchableOpacity onPress={handleClearSearch} style={styles.clearIcon}>
            <Icon name={"close-circle-outline"} size={24} color={theme.colors.secondary} style={styles.searchIcon} />
          </TouchableOpacity>
        )}
      </View>

      {isFocused && !isActiveQuery && renderRecentSearches()}
      {isLoading && (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={theme.colors.secondary} />
        </View>
      )}
      {isSuccess && movies.length === 0 && renderEmptyState()}
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <MovieCard movie={item} onPress={handleMoviePress} />
        )}
        contentContainerStyle={styles.listContent}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        keyboardShouldPersistTaps="handled"
        ListFooterComponent={renderFooter}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.border,
    margin: theme.spacing.md,
    borderRadius: 8,
    paddingHorizontal: theme.spacing.sm,
    height: 48,
  },
  searchInput: {
    flex: 1,
    height: '100%',
    ...theme.typography.subheading,
    backgroundColor: theme.colors.border,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },
  recentSearchesContainer: {
    paddingHorizontal: theme.spacing.md,
  },
  recentSearchesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textRecent: {
    ...theme.typography.subheading,
    color: theme.colors.text.primary,
  },
  text: {
    ...theme.typography.subheading,
    color: theme.colors.text.secondary,
  },
  clearText: {
    ...theme.typography.heading,
    color: theme.colors.text.secondary,
  },
  listContent: {
    paddingVertical: theme.spacing.sm,
  },
  notFoundText: {
    ...theme.typography.heading,
    color: theme.colors.text.primary,
  },
  clearIcon: {
    padding: theme.spacing.xs,
  },
});

export default SearchScreen;
