import {
  bus,
  EVENT_PREVIEW_PLAYER_ENDED_CLIP,
  EVENT_PREVIEW_PLAYER_REPORTED_TIME,
  type PreviewPlayerReportedTime,
} from "./events/eventBus";
import { PreviewPlayerCard } from "./previewPlayerCard";

export type PreviewControls = {
  load(url: string): void;
};

export class PreviewPlayer {
  private readonly audio: HTMLAudioElement;

  constructor(audio: HTMLAudioElement = new Audio()) {
    this.audio = audio;
    audio.addEventListener("ended", () => {
      bus.publish(EVENT_PREVIEW_PLAYER_ENDED_CLIP, undefined);
    });
    audio.addEventListener("timeupdate", () => {
      const currentTime = audio.currentTime;
      const rawDuration = audio.duration;
      const report: PreviewPlayerReportedTime = {
        currentTime: currentTime,
        duration: clipDuration(rawDuration),
      };
      bus.publish(EVENT_PREVIEW_PLAYER_REPORTED_TIME, report);
    });
  }

  load(url: string): void {
    this.pause();
    this.audio.src = url;
    this.audio.load();
  }

  play(): Promise<void> {
    return this.audio.play();
  }

  pause(): void {
    this.audio.pause();
  }

  get paused(): boolean {
    return this.audio.paused;
  }
}

export function mountPreviewPlayer(
  root: HTMLElement,
  audio: HTMLAudioElement = new Audio(),
): PreviewControls {
  const card = new PreviewPlayerCard(root);
  const player = new PreviewPlayer(audio);
  const showTime = (report: PreviewPlayerReportedTime): void => {
    card.setTime(report.currentTime, report.duration);
  };
  const showStopped = (): void => {
    card.setPlaying(false);
  };
  bus.subscribe(EVENT_PREVIEW_PLAYER_REPORTED_TIME, showTime);
  bus.subscribe(EVENT_PREVIEW_PLAYER_ENDED_CLIP, showStopped);
  card.button.addEventListener("click", () => {
    void toggle(player, card);
  });

  return {
    load(url: string): void {
      player.load(url);
      card.reset();
    },
  };
}

async function toggle(player: PreviewPlayer, card: PreviewPlayerCard): Promise<void> {
  if (player.paused === false) {
    player.pause();
    card.setPlaying(false);
    return;
  }

  try {
    await player.play();
    card.setPlaying(true);
  } catch {
    card.setPlaying(false);
  }
}

function clipDuration(duration: number): number {
  if (Number.isFinite(duration) === false) {
    return 0;
  }
  return duration;
}
