# Features

One line each: the code that does the work, and the test that proves it.

- Song search: `src/searchBar.ts` and `src/itunes.ts`. Proved by `src/searchBar.test.ts`.
- Song upload and trim: `src/uploadSong.ts` and `src/trimAudio.ts`. Proved by `src/uploadSong.test.ts`.
- Light show generator: `src/lightShowGenerator.ts` publishes `GeneratorBuiltShow`. Proved by `src/lightShowGenerator.test.ts`.
- Show preview: `src/previewPlayer.ts` publishes `PreviewPlayerReportedTime` and `PreviewPlayerEndedClip`. Proved by `src/previewPlayer.test.ts` and `src/previewSync.test.ts`.
- Show download: `src/showPackage.ts` and `src/downloadFile.ts`. Proved by `src/lightShowGenerator.test.ts` and `src/showPackage.test.ts`.
- Recent history: `src/recentHistory.ts` applies `GeneratorBuiltShow`. Proved by `src/recentHistory.test.ts`.
