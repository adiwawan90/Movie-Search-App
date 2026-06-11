# Movie Search App

A React Native CLI starter project for the Movie Search App assignment.

## Setup

### Prerequisites

- Node.js >= 22
- Yarn
- React Native development environment ([Setup Guide](https://reactnative.dev/docs/set-up-your-environment))
- TMDB API key (free at https://developer.themoviedb.org/)

### Installation

```bash
# 1. Install dependencies
yarn install

# 2. Configure API key
cp .env.example .env
# Edit .env and add your TMDB API key

# 3. Install iOS pods (macOS only)
cd ios && bundle install && bundle exec pod install && cd ..

# 4. Run the app
yarn ios     # or
yarn android
```

#### Notes

```bash
# 1. State managemen & persist: Zustand & AsyncStorage
# 2. Icon library: @react-native-vector-icon
# 3. Add new folder > store

# stuck
# 1. @react-native-vector-icon, on ios doesnt work properly, like icon name not found but on android build its no issue.
# 2. when build android, facing some issues:
  # a. SDK location not found => create file android/local.properties
  # b. NDK (27.1.12297006) did not have a source.properties file. Install via Android Studio failed, download & extract manually (works fine)

```