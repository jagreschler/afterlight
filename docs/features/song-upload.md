# Song upload and trim

The user can upload an audio file from the computer. The file stays in the browser. Its name, without the extension, is the title. There is no artist and no artwork. The same song card shows it.

An iTunes preview is always the first 30 seconds, so Show length and Start at stay locked at 30 and 0. An upload can run for 30, 45, or 60 seconds, and it can start later in the song. A file shorter than the choice is used whole. If the window runs past the end, the show uses the audio that is left.

## Files

- `src/uploadSong.ts` is the note, the button, and the local song.
- `src/trimAudio.ts` cuts the samples to that window.
- `src/analyzePreview.ts` reads the audio, trims it, then hands it to analysis.
- `src/generateShowCard.ts` is Show length and Start at.
- `src/songCard.ts` shows the uploaded title.
