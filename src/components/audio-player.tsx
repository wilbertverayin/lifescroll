'use client';

import type React from 'react';
import { useState, useRef } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

const formatTime = (time: number) => {
  if (!Number.isFinite(time)) return '0:00';
  return `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, '0')}`;
};

const AudioPlayer: React.FC<{ src: string }> = ({ src }) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [failed, setFailed] = useState(false);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) audio.pause();
    else audio.play().catch(() => setFailed(true));
  };

  const button = 'grid h-12 w-12 flex-none place-items-center border-2 border-current';

  return (
    <div className="mt-auto flex items-center gap-3 p-5 pt-0 md:p-8 md:pt-0">
      <audio
        ref={audioRef}
        src={src}
        muted={isMuted}
        preload="metadata"
        onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
        onTimeUpdate={event => setCurrentTime(event.currentTarget.currentTime)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setFailed(true)}
      />
      {failed ? (
        <p className="text-base">The sound for this post did not load.</p>
      ) : (
        <>
          <button type="button" className={button} onClick={toggle} aria-label={isPlaying ? 'Pause sound' : 'Play sound'}>
            {isPlaying ? <Pause aria-hidden /> : <Play aria-hidden />}
          </button>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={currentTime}
            aria-label="Position in the sound"
            className="h-11 min-w-0 flex-1 accent-current"
            onChange={event => { if (audioRef.current) audioRef.current.currentTime = Number(event.target.value); }}
          />
          <span className="flex-none text-base">{formatTime(currentTime)} of {formatTime(duration)}</span>
          <button type="button" className={button} onClick={() => setIsMuted(!isMuted)} aria-label={isMuted ? 'Unmute' : 'Mute'}>
            {isMuted ? <VolumeX aria-hidden /> : <Volume2 aria-hidden />}
          </button>
        </>
      )}
    </div>
  );
};

export default AudioPlayer;
