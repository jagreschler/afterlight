# Light show generator

After a song is chosen, the user clicks Generate. The button reads "Analyzing song…", then "Building light show…". If that fails, it shows a short error and can be clicked again.

Analysis runs once, before anything plays. It makes 50 frames a second, one every 20 ms. Each frame has bass, mids, and treble, plus the beat times. Pulse turns those into 200 channel levels for Tesla's Model S layout. Sync lights off, the default, is split: headlights on a bass beat, turn signals on a treble beat. Sync lights on is together: every mapped light flashes at once. Lit channels then fade. After about a second with no beat, the turn signals alternate left and right so the car is not dark. Pulse skips bulbs that Model 3 and Model Y share. The frames become an uncompressed FSEQ 2.0 file. The same step writes the WAV that Download saves.

## Files

- `src/lightShowGenerator.ts` runs Generate and publishes `GeneratorBuiltShow`.
- `src/events/eventBus.ts` carries that event.
- `src/generateShowCard.ts` is the button and Sync lights.
- `src/analyzePreview.ts` loads the audio.
- `src/analyzeAudio.ts` builds the frames and the beats.
- `src/bands.ts`, `src/fft.ts`, `src/onsets.ts`, and `src/resample.ts` measure the sound.
- `src/channels.ts` names the bulbs the show may use.
- `src/pulse.ts` flashes and fades.
- `src/gapFiller.ts` fills long gaps with the turn signals.
- `src/fseqWriter.ts` writes the FSEQ file.
- `src/wavWriter.ts` writes the matching WAV.
