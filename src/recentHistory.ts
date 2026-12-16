import type { Song } from "./itunes";

const STORAGE_KEY = "afterlight.recent";
const LIMIT = 5;

export type Recipe = {
  song: Song;
  seconds: number;
  start: number;
  syncLights: boolean;
};

export type RecipeStore = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export type RecentView = {
  show(recipes: Recipe[]): void;
};

export type RecentUpdate = {
  apply(view: RecentView): void;
};

type ShowChoice = {
  song: Song;
  seconds: number;
  start: number;
  syncLights: boolean;
};

const quietUpdate: RecentUpdate = {
  apply(): void {},
};

export function loadRecipes(store: RecipeStore): Recipe[] {
  try {
    const raw = store.getItem(STORAGE_KEY);
    return recipesFrom(raw);
  } catch {
    return [];
  }
}

export function rememberRecipe(store: RecipeStore, recipe: Recipe): Recipe[] {
  const current = loadRecipes(store);
  const next = [recipe];
  for (const item of current) {
    if (!sameRecipe(item, recipe)) {
      next.push(item);
    }
  }
  const kept = next.slice(0, LIMIT);
  try {
    const saved = JSON.stringify(kept);
    store.setItem(STORAGE_KEY, saved);
  } catch {
    return current;
  }
  return kept;
}

export function recentUpdate(store: RecipeStore, choice: ShowChoice): RecentUpdate {
  const recipe = recipeFromShow(choice.song, choice.seconds, choice.start, choice.syncLights);
  if (recipe === null) {
    return quietUpdate;
  }
  const update: RecentUpdate = {
    apply(view: RecentView): void {
      const recipes = rememberRecipe(store, recipe);
      view.show(recipes);
    },
  };
  return update;
}

export function recipeFromShow(
  song: Song,
  seconds: number,
  start: number,
  syncLights: boolean,
): Recipe | null {
  if (song.trackId === 0) {
    return null;
  }
  return {
    song: song,
    seconds: seconds,
    start: start,
    syncLights: syncLights,
  };
}

function recipesFrom(raw: string | null): Recipe[] {
  if (raw === null) {
    return [];
  }
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    return [];
  }
  const recipes: Recipe[] = [];
  for (const item of parsed) {
    if (isRecipe(item)) {
      recipes.push(item);
    }
  }
  return recipes;
}

function isRecipe(value: unknown): value is Recipe {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  return "song" in value && "seconds" in value && "start" in value && "syncLights" in value;
}

function sameRecipe(left: Recipe, right: Recipe): boolean {
  return (
    left.song.trackId === right.song.trackId &&
    left.seconds === right.seconds &&
    left.start === right.start &&
    left.syncLights === right.syncLights
  );
}
