import React from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import theme from '../theme';
import useFavoriteStore from '../hooks/useFavoriteStore';
import { Ionicons as Icon } from '@react-native-vector-icons/ionicons';
import DeviceInfo from 'react-native-device-info';

const APP_VERSION = DeviceInfo.getVersion();

const SettingsScreen: React.FC = () => {
  const { favoriteIds, clearFavorites } = useFavoriteStore();

  const handleClearAll = () => {
    if (favoriteIds.length === 0) {
      Alert.alert(
        "Already Empty",
        "You don't have any favorite movies to clear."
      );
      return;
    }

    Alert.alert(
      "Clear All Favorites",
      "Are you sure you want to remove all movies from your favorites? This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Clear All",
          onPress: () => clearFavorites(),
          style: "destructive",
        },
      ]
    );
  };
  return (
    <View style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Personal Setting</Text>

        <TouchableOpacity style={styles.settingItem} onPress={handleClearAll}>
          <View style={styles.settingItemLeft}>
            <Icon name="trash-outline" size={20} color={theme.colors.error} />
            <Text style={styles.settingItemText}>Clear All Favorites</Text>
          </View>
          <View style={styles.settingItemRight}>
            <Text style={styles.badgeText}>{favoriteIds.length} items</Text>
            <Icon name="chevron-forward" size={20} color={theme.colors.secondary} />
          </View>
        </TouchableOpacity>
        <View style={styles.divider} />
      </View>
      <View style={styles.footer}>
        <Text style={styles.appName}>MovieSearchApp</Text>
        <Text style={styles.versionAppText}>Version {APP_VERSION}</Text>
      </View>
    </View>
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
  section: {
    marginTop: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  sectionTitle: {
    ...theme.typography.subheading,
    color: theme.colors.secondary,
    marginBottom: theme.spacing.md,
    fontWeight: 'bold',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderRadius: 12,
  },
  settingItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingItemText: {
    ...theme.typography.body,
    color: theme.colors.primary,
    marginLeft: theme.spacing.md,
    fontWeight: '600',
  },
  badgeText: {
    ...theme.typography.body,
    color: theme.colors.secondary,
    fontSize: 12,
    marginRight: theme.spacing.xs,
  },
  footer: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: theme.spacing.xl,
  },
  logoPlaceholder: {
    marginBottom: theme.spacing.sm,
  },
  appName: {
    ...theme.typography.heading,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  versionAppText: {
    ...theme.typography.caption,
    color: theme.colors.accent,
    marginTop: 4,
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: theme.colors.border,
  },
});

export default SettingsScreen;
