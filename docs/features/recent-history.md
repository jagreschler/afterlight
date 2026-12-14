# Recent history

After the user generates a show from an iTunes song, the page saves a recipe. A recipe is the song details needed to fetch the preview again, plus the length, the start, and Sync lights. It does not save the generated files. An uploaded song is not saved, because that file cannot stay in the browser.

The list shows the five newest recipes, newest first, and hides when it is empty. The same song with the same options moves to the top instead of appearing twice. A click restores that song and those options, then generates the show again. If storage is missing or the saved data is bad, the list is empty.

## Files

- `src/recentHistory.ts` loads and saves recipes, keeps five, and turns `GeneratorBuiltShow` into a list update. An upload becomes an update that changes nothing.
- `src/recentHistoryCard.ts` draws the Recent list.
- `src/main.ts` listens for `GeneratorBuiltShow` and replays a click.
- `src/events/eventBus.ts` carries `GeneratorBuiltShow`.
