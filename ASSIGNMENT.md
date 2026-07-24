
## Overview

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

