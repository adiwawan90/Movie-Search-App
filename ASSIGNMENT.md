# React Native Developer — Take-Home Assignment

## Overview

Extend the provided **Movie Search App** starter using React Native CLI and the TMDB API.

- **Duration**: 3 calendar days from receipt — plan the time around your own schedule (time zones, your day job).
- **API**: TMDB API (free) — https://developer.themoviedb.org/
- **Builds & runs**: your submission must build and run on **both iOS and Android**. Note any platform-specific setup (API key, Node/Xcode/JDK versions) in the README.

### Explore first, then build on it — with judgment

Explore the existing code and **match its structural conventions** (folder layout, naming, the
query-key style, theme-token usage) so your additions feel native to the codebase.

The starter is intentionally minimal. **Several shipped pieces are baseline stubs you are expected
to harden, not preserve.** Treat these as explicit improvement targets:

1. `MovieCard` shows **no fallback** when a poster image is missing.
2. The Home **loading** state is a bare spinner (no skeleton/placeholder).
3. The Home **error** state has **no retry**.
4. The query-key factory covers only the popular list — **extend the same pattern** to every new
   query you add.

---

## Required (4)

**Use git as you work.** The starter is already a git repository — commit as you build each feature, not one big commit at the end. Keep the `.git` folder in your submission.

### 1. Popular Movies (Home) — Enhance Existing Screen
- Implement infinite scroll pagination — load the next page of results as the user scrolls to the end of the list ✅
- Pull-to-refresh ✅
- Rating visualization (stars or badge) ✅
- Reflect each movie's favorite status on its card ✅

### 2. Search — New Screen
- Search bar with results using the existing `MovieCard` component ✅
- Recent searches — save last 5 keywords locally, show when the search bar is focused ✅
- Empty state when no results found ✅
- Clear / cancel search ✅
- Reflect each movie's favorite status on its card ✅

### 3. Movie Detail — New Screen
Navigate by tapping a movie card:
- Movie backdrop, title, rating, genres, release date, runtime ✅
- Overview text ✅
- Favorite toggle ✅

### 4. Favorites — New Screen
- Favorited movies list (reuse `MovieCard`) ✅
- Persisted across restarts ✅
- Remove from favorites ✅
- Empty state ✅

## Optional

The Required items are the baseline. If you have time and interest, pick any of these — none are expected.

### 5. My Review — Bottom Sheet Modal
- Bottom sheet for writing reviews on the Detail screen; rating, title, review text
- Multiple reviews per movie — stored locally; review list with delete

### 6. Movie Detail — Cast & Reviews
- Cast list and TMDB reviews on the Detail screen ✅

### 7. Settings — Theme & Extras
- Dark mode toggle that switches the **entire app theme**, persisted across restarts
- Language switch (English / Indonesian via TMDB `language`)
- Clear all favorites (with confirmation), app version display ✅

### 8. Favorites — Tab Badge
- Count badge on the Favorites tab icon ✅

---

## Deliverables

1. **ZIP** of the project — include the `.git` folder. Strip build and dependency artifacts so the archive stays small: `node_modules/`, iOS `Pods/`, `ios/build/`, `android/build/`, `android/.gradle/` — we run a clean install, so don't ship these. Also leave out your `.env` — it holds your personal API key (it's already gitignored, so just make sure it's not in the ZIP).
2. **README** — the setup steps to build and run (API key, platform versions). Optionally, jot down the main things you considered or got stuck on while building — a few lines is plenty, no need to be thorough. We may ask about your approach in the interview.

Good luck!
