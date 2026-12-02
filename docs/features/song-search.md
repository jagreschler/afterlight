# Song search

The user types a song or artist. Afterlight asks the iTunes catalog and shows up to eight matches, with artwork. The user picks one by clicking it, or with the arrow keys and Enter. Escape closes the list.

The box waits until typing stops, and it does not search until the text is at least two letters. An answer for an older query is dropped. `src/itunes.ts` is the only file that talks to Apple. The rest of the app sees a song: name, artist, artwork, and a 30-second preview address. The chosen song shows on its own card.

## Files

- `src/itunes.ts` asks iTunes and keeps only complete songs.
- `src/debouncedSearch.ts` waits 300 ms and drops stale answers.
- `src/searchBar.ts` handles typing, the keyboard, and a pick.
- `src/searchBarCard.ts` draws the box, the list, and the status line.
- `src/songCard.ts` shows the song the user picked.
