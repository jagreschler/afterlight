# Show download

Generate builds a zip and keeps it in the browser. Download sits beside Generate. It stays off until the zip matches the current song, length, start, and Sync lights. Changing any of those turns Download off until the user generates again. A click saves the zip. The name comes from the artist and the song, or from the uploaded file name.

The zip holds three files. The light file and the audio file share that name, because Tesla matches them. A short README says to format the stick as exFAT or FAT32, put both files in a root folder named LightShow, and start the show from Toybox.

## Files

- `src/showPackage.ts` packs the zip and writes the USB note.
- `src/fseqWriter.ts` is the light file in the zip.
- `src/wavWriter.ts` is the audio file in the zip.
- `src/slugify.ts` makes the shared file name.
- `src/downloadFile.ts` starts the browser save.
- `src/lightShowGenerator.ts` keeps the zip and turns Download on.
- `src/generateShowCard.ts` is the Download button.
