import type { Song } from "../itunes";
import type { PulseMode } from "../pulse";

export const EVENT_GENERATOR_BUILT_SHOW = "GeneratorBuiltShow";
export const EVENT_PREVIEW_PLAYER_REPORTED_TIME = "PreviewPlayerReportedTime";
export const EVENT_PREVIEW_PLAYER_ENDED_CLIP = "PreviewPlayerEndedClip";

export type GeneratorBuiltShow = {
  mode: PulseMode;
  song: Song;
  seconds: number;
  start: number;
  syncLights: boolean;
};

export type PreviewPlayerReportedTime = {
  currentTime: number;
  duration: number;
};

type Listener = (detail: unknown) => void;

export class EventBus {
  private readonly lists: Record<string, Listener[]> = {};

  subscribe<T>(name: string, listener: (detail: T) => void): void {
    const current = this.lists[name] ?? [];
    const stored = listener as Listener;
    const next = current.concat(stored);
    this.lists[name] = next;
  }

  publish<T>(name: string, detail: T): void {
    const current = this.lists[name] ?? [];
    for (const listener of current) {
      const call = listener as (value: T) => void;
      call(detail);
    }
  }

  reset(): void {
    const names = Object.keys(this.lists);
    for (const name of names) {
      delete this.lists[name];
    }
  }
}

export const bus = new EventBus();
