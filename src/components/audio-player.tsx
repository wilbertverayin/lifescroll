
'use client';

import type React from 'react';
import { useState, useRef, useEffect, type RefObject } from 'react';
import { Play, Pause, Volume2, VolumeX, Rewind, FastForward } from 'lucide-react';
import { IconButton } from '@/components/icon-button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

interface AudioPlayerProps {
  src: string;
  className?: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ src, className }) => {
  const audioRef: RefObject<HTMLAudioElement> = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);

  // If no src is provided, don't render the player
  if (!src) {
    return null;
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      const setAudioData = () => {
        setDuration(audio.duration);
        setCurrentTime(audio.currentTime);
      };

      const setAudioTime = () => setCurrentTime(audio.currentTime);

      audio.addEventListener('loadeddata', setAudioData);
      audio.addEventListener('timeupdate', setAudioTime);
      audio.addEventListener('ended', () => setIsPlaying(false));

      // Set initial volume
      audio.volume = volume;

      return () => {
        audio.removeEventListener('loadeddata', setAudioData);
        audio.removeEventListener('timeupdate', setAudioTime);
        audio.removeEventListener('ended', () => setIsPlaying(false));
      };
    }
  }, [audioRef, volume, src]); // Added src to dependencies
  
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.muted = isMuted;
    }
  }, [isMuted, audioRef]);


  const togglePlayPause = () => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        // Ensure src is loaded before playing, especially if src can change
        if (audio.readyState >= 2) { // HAVE_CURRENT_DATA or more
           audio.play().catch(error => console.error("Error playing audio:", error));
        } else {
          // Attempt to load if not ready
          audio.load();
          audio.play().catch(error => console.error("Error playing audio after load attempt:", error));
        }
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeSliderChange = (value: number[]) => {
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = value[0];
      setCurrentTime(value[0]);
    }
  };
  
  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0];
    setVolume(newVolume);
    setIsMuted(newVolume === 0);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };
  
  const seek = (amount: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, Math.min(duration || 0, audioRef.current.currentTime + amount));
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time) || !isFinite(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <div className={cn('p-2 rounded-lg bg-background/50 backdrop-blur-sm shadow-md w-full max-w-md', className)}>
      <audio ref={audioRef} src={src} preload="metadata" onCanPlay={() => {
        if (audioRef.current) setDuration(audioRef.current.duration);
      }}></audio>
      <div className="flex items-center space-x-2">
        <IconButton
          icon={isPlaying ? Pause : Play}
          onClick={togglePlayPause}
          tooltip={isPlaying ? 'Pause' : 'Play'}
          variant="ghost"
          size="sm"
          className="text-accent hover:text-accent/80"
        />
        <IconButton icon={Rewind} onClick={() => seek(-10)} tooltip="Rewind 10s" variant="ghost" size="sm" className="text-accent hover:text-accent/80" />
        <IconButton icon={FastForward} onClick={() => seek(10)} tooltip="Forward 10s" variant="ghost" size="sm" className="text-accent hover:text-accent/80" />
        
        <span className="text-xs text-foreground/80 w-10 text-center">{formatTime(currentTime)}</span>
        <Slider
          value={[currentTime]}
          max={duration || 0}
          step={1}
          onValueChange={handleTimeSliderChange}
          className="flex-grow [&>span>span]:bg-accent"
          aria-label="Audio progress"
          disabled={!duration || isNaN(duration)}
        />
        <span className="text-xs text-foreground/80 w-10 text-center">{formatTime(duration)}</span>

        <IconButton
            icon={isMuted || volume === 0 ? VolumeX : Volume2}
            onClick={toggleMute}
            tooltip={isMuted ? 'Unmute' : 'Mute'}
            variant="ghost"
            size="sm"
            className="text-accent hover:text-accent/80"
        />
        <Slider
            value={[isMuted ? 0 : volume]}
            max={1}
            step={0.01}
            onValueChange={handleVolumeChange}
            className="w-20 [&>span>span]:bg-accent"
            aria-label="Volume control"
        />
      </div>
    </div>
  );
};

export default AudioPlayer;
