# Show preview

The user hears the chosen song with a Play button, a progress bar, and the time. After Generate, the page shows two pictures of a Model 3, front and top. Headlights and turn signals sit on the lamps. The same channel drives the matching lamp in both views. On a narrow screen the views stack. On a wide screen they sit side by side.

The pictures follow the song. Each time update picks the frame for that moment: take off the chosen start, then step in 20 ms frames. On pause the lights hold. Right after Generate they show the first frame.

## Files

- `src/previewPlayer.ts` plays the song and publishes `PreviewPlayerReportedTime` and `PreviewPlayerEndedClip`.
- `src/previewPlayerCard.ts` is Play, Pause, the bar, and the time. It listens for those events.
- `src/events/eventBus.ts` carries them.
- `src/previewRenderer.ts` shows the two car views.
- `src/previewDraw.ts` places the photos and the lamp shapes.
- `src/previewLayout.ts` holds where each lamp sits.
- `src/frameAt.ts` picks the frame for a moment in the song.
- `src/lightShowGenerator.ts` paints that frame on the pictures.
- `src/main.ts` listens for `PreviewPlayerReportedTime` and paints that frame.
