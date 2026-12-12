import React from "react";
import { Audio, getStaticFiles, interpolate, Sequence, staticFile } from "remotion";

/**
 * Music + SFX layer. Drop licensed files (e.g. from Envato Elements) into public/audio/
 * with these names. Missing files are skipped, so the video renders with whatever is present.
 */
export const AUDIO_FILES = {
  music: "audio/music.mp3",
  whoosh: "audio/whoosh.wav",
  click: "audio/click.wav",
  impact: "audio/impact.wav",
  ticker: "audio/ticker.wav",
} as const;

export type SfxKind = Exclude<keyof typeof AUDIO_FILES, "music">;
export type SfxEvent = { kind: SfxKind; at: number };

const VOLUME: Record<SfxKind, number> = { whoosh: 0.35, click: 0.45, impact: 0.5, ticker: 0.22 };
const MUSIC_VOL = 0.07;

const findFile = (name: string) => {
  const files = getStaticFiles();
  // allow .mp3 or .wav for any slot
  const base = name.replace(/\.(mp3|wav)$/, "");
  return files.find((f) => f.name === `${base}.mp3` || f.name === `${base}.wav`)?.name ?? null;
};

export const SoundLayer: React.FC<{ fps: number; durationS: number; events: SfxEvent[] }> = ({ fps, durationS, events }) => {
  const music = findFile(AUDIO_FILES.music);
  const total = Math.round(durationS * fps);
  return (
    <>
      {music && (
        <Audio
          src={staticFile(music)}
          loop
          volume={(f) =>
            MUSIC_VOL *
            interpolate(f, [0, fps * 0.6, total - fps * 1.8, total], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          }
        />
      )}
      {events.map((e, i) => {
        const file = findFile(AUDIO_FILES[e.kind]);
        if (!file) return null;
        return (
          <Sequence key={i} from={Math.max(0, Math.round(e.at * fps))} durationInFrames={fps * 3} layout="none">
            <Audio src={staticFile(file)} volume={VOLUME[e.kind]} />
          </Sequence>
        );
      })}
    </>
  );
};
