'use client';

import type React from 'react';
import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Flag, Heart, Link2, Square, Volume2 } from 'lucide-react';
import type { ContentItemData } from '@/lib/types';
import { paletteFor, paletteStyle } from '@/lib/palettes';
import { ColorSquares } from '@/components/color-squares';
import AudioPlayer from '@/components/audio-player';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';

interface ContentItemProps {
  item: ContentItemData;
  index: number;
  isActive: boolean;
}

const ContentItem: React.FC<ContentItemProps> = ({ item, index, isActive }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [part, setPart] = useState(0);
  const [readAloud, setReadAloud] = useState(false);
  const { toast } = useToast();

  const segment = item.segments[part];
  const parts = item.segments.length;
  const text = segment?.text;

  useEffect(() => {
    if (!isActive || !readAloud || !text || !window.speechSynthesis) return;
    const speech = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(speech);
    return () => speechSynthesis.cancel();
  }, [isActive, readAloud, text]);

  if (!segment) return null;

  const turn = (step: number) => setPart(current => (current + step + parts) % parts);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast({ title: 'Link copied' });
    } catch {
      toast({ title: 'The link could not be copied', description: 'Copy it from the address bar instead.', variant: 'destructive' });
    }
  };

  return (
    <article className="post" data-index={index} aria-label={`Post ${index + 1}`} style={paletteStyle(paletteFor(index, part % 2 === 1))}>
      <ColorSquares text={segment.text} imageUrl={segment.imageUrl} priority={isActive}>
        {segment.audioUrl && <AudioPlayer src={segment.audioUrl} key={part} />}
      </ColorSquares>

      <div className="post-controls">
        {parts > 1 && (
          <div className="parts">
            <button type="button" onClick={() => turn(-1)} aria-label="Previous part"><ArrowLeft aria-hidden /></button>
            <span aria-live="polite">Part {part + 1} of {parts}</span>
            <button type="button" onClick={() => turn(1)} aria-label="Next part"><ArrowRight aria-hidden /></button>
          </div>
        )}
        <div className="actions">
          <button type="button" aria-pressed={isLiked} aria-label={`Like, ${item.likes + Number(isLiked)} likes`} onClick={() => setIsLiked(!isLiked)}>
            <Heart aria-hidden fill={isLiked ? 'currentColor' : 'none'} />
            <span>{item.likes + Number(isLiked)}</span>
          </button>
          <button type="button" aria-pressed={readAloud} onClick={() => setReadAloud(!readAloud)}>
            {readAloud ? <Square aria-hidden fill="currentColor" /> : <Volume2 aria-hidden />}
            <span>{readAloud ? 'Stop' : 'Read aloud'}</span>
          </button>
          <button type="button" onClick={copyLink}>
            <Link2 aria-hidden />
            <span>Copy link</span>
          </button>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <button type="button">
                <Flag aria-hidden />
                <span>Report</span>
              </button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Report this post?</AlertDialogTitle>
                <AlertDialogDescription>
                  Use this for something harmful or inappropriate. This is a demo, so the report goes nowhere.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep it</AlertDialogCancel>
                <AlertDialogAction
                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                  onClick={() => toast({ title: 'Report made', description: 'This is a demo, so nobody receives it.' })}
                >
                  Report post
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </article>
  );
};

export default ContentItem;
