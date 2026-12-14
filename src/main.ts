import type { Song } from "./itunes";
import { searchSongs } from "./itunes";
import {
  bus,
  EVENT_GENERATOR_BUILT_SHOW,
  EVENT_PREVIEW_PLAYER_REPORTED_TIME,
  type GeneratorBuiltShow,
  type PreviewPlayerReportedTime,
} from "./events/eventBus";
import { mountPreviewPlayer } from "./previewPlayer";
import { loadRecipes, recentUpdate, type Recipe } from "./recentHistory";
import { mountRecentHistory } from "./recentHistoryCard";
import { mountSearchBar } from "./searchBar";
import { mountLightShowGenerator } from "./lightShowGenerator";
import { mountSongCard } from "./songCard";
import { mountUploadSong } from "./uploadSong";

const searchRoot = document.querySelector("#search");
const uploadRoot = document.querySelector("#upload");
const recentRoot = document.querySelector("#recent");
const cardRoot = document.querySelector("#selected-song");
const previewRoot = document.querySelector("#preview");
const generateRoot = document.querySelector("#generate");

if (!(generateRoot instanceof HTMLElement)) {
  throw new Error("Afterlight is missing its #generate element.");
}
if (!(searchRoot instanceof HTMLElement)) {
  throw new Error("Afterlight is missing its #search element.");
}
if (!(uploadRoot instanceof HTMLElement)) {
  throw new Error("Afterlight is missing its #upload element.");
}
if (!(recentRoot instanceof HTMLElement)) {
  throw new Error("Afterlight is missing its #recent element.");
}
if (!(cardRoot instanceof HTMLElement)) {
  throw new Error("Afterlight is missing its #selected-song element.");
}
if (!(previewRoot instanceof HTMLElement)) {
  throw new Error("Afterlight is missing its #preview element.");
}

const generator = mountLightShowGenerator(generateRoot);
const card = mountSongCard(cardRoot);
const preview = mountPreviewPlayer(previewRoot);

function chooseSong(song: Song): void {
  card.show(song);
  preview.load(song.previewUrl);
  generator.songSelected(song);
}

mountSearchBar(searchRoot, {
  search: searchSongs,
  onSelect: chooseSong,
});
mountUploadSong(uploadRoot, chooseSong);
const savedRecipes = loadRecipes(localStorage);
const recent = mountRecentHistory(recentRoot, savedRecipes, replay);
bus.subscribe(EVENT_GENERATOR_BUILT_SHOW, saveRecent);
bus.subscribe(EVENT_PREVIEW_PLAYER_REPORTED_TIME, followLights);

function saveRecent(show: GeneratorBuiltShow): void {
  const update = recentUpdate(localStorage, show);
  update.apply(recent);
}

function followLights(report: PreviewPlayerReportedTime): void {
  generator.follow(report.currentTime);
}

function replay(recipe: Recipe): void {
  card.show(recipe.song);
  preview.load(recipe.song.previewUrl);
  generator.restore(recipe.song, recipe.seconds, recipe.start, recipe.syncLights);
}

const appVersion = document.createElement("p");
appVersion.className = "app-version";
appVersion.textContent = `v${__APP_VERSION__}`;
document.body.append(appVersion);
