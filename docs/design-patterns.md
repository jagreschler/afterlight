# Design patterns

## Event bus

`src/events/eventBus.ts` is the shared bus. Event names are the `EVENT_...` constants in that file.

`src/lightShowGenerator.ts` publishes `GeneratorBuiltShow`. `src/main.ts` listens and asks recent history to save the recipe.

`src/previewPlayer.ts` publishes `PreviewPlayerReportedTime` and `PreviewPlayerEndedClip`. `src/main.ts` listens for the time and moves the light preview. The player card listens for the time and for the clip ending.

## Null object

`recentUpdate` in `src/recentHistory.ts` always returns an update with `apply`. For an iTunes show, `apply` saves the recipe and then shows the list. For an upload, `apply` does nothing. The caller does not check which one it got.
