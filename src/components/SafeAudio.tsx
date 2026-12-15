import React from 'react';
import { Audio, staticFile } from 'remotion';
import { AudioCategory, getAudioPath } from '../data/assets';

export interface SafeAudioProps {
  category: AudioCategory;
  name: string;
  volume?: number | ((frame: number) => number);
  loop?: boolean;
  startFrom?: number;
  endAt?: number;
  playbackRate?: number;
}

export const SafeAudio: React.FC<SafeAudioProps> = ({
  category,
  name,
  volume = 1,
  loop = false,
  startFrom,
  endAt,
  playbackRate = 1,
}) => {
  const audioPath = getAudioPath(category, name);
  if (!audioPath) {
    return null;
  }

  return (
    <Audio
      src={staticFile(audioPath)}
      volume={volume}
      loop={loop}
      startFrom={startFrom}
      endAt={endAt}
      playbackRate={playbackRate}
    />
  );
};
