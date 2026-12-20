
'use client';

import type React from 'react';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Heart, Share2, Flag, MessageCircle, ChevronLeft, ChevronRight, Dot, Speaker, VolumeX } from 'lucide-react';
import type { ContentItemData } from '@/lib/types';
import { cn } from '@/lib/utils';
import { IconButton } from '@/components/icon-button';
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
  className?: string;
  isActive: boolean;
}

const ContentItem: React.FC<ContentItemProps> = ({ item, className, isActive }) => {
  const [likes, setLikes] = useState(item.likes);
  const [isLiked, setIsLiked] = useState(false);
  const [currentSegmentIndex, setCurrentSegmentIndex] = useState(0);
  const { toast } = useToast();

  const [isTTSEnabledByUser, setIsTTSEnabledByUser] = useState(false);
  const [isCurrentlySpeaking, setIsCurrentlySpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const currentSegment = item.segments?.[currentSegmentIndex];

  useEffect(() => {
    setCurrentSegmentIndex(0);
    // When item changes, ensure TTS is stopped for the old item/segment
    speechSynthesis.cancel();
    setIsCurrentlySpeaking(false);
  }, [item.id]);

  useEffect(() => {
    const cleanupSpeech = () => {
      if (speechSynthesis.speaking || utteranceRef.current) {
        speechSynthesis.cancel();
      }
      setIsCurrentlySpeaking(false);
      utteranceRef.current = null;
    };
  
    if (isActive && isTTSEnabledByUser && currentSegment?.text && typeof window !== 'undefined' && window.speechSynthesis) {
      cleanupSpeech(); // Cancel any previous speech
  
      const newUtterance = new SpeechSynthesisUtterance(currentSegment.text);
      newUtterance.onstart = () => setIsCurrentlySpeaking(true);
      newUtterance.onend = () => {
        setIsCurrentlySpeaking(false);
        utteranceRef.current = null;
      };
      newUtterance.onerror = (event) => {
        console.error('Speech synthesis error:', event);
        setIsCurrentlySpeaking(false);
        utteranceRef.current = null;
        // Optionally, inform the user about the error
        // toast({ title: "TTS Error", description: "Could not play audio for text.", variant: "destructive" });
      };
      
      utteranceRef.current = newUtterance;
      speechSynthesis.speak(newUtterance);
    } else {
      cleanupSpeech();
    }
  
    return cleanupSpeech; // Cleanup on unmount or when dependencies change
  }, [isActive, isTTSEnabledByUser, currentSegment?.text, item.id]); // item.id ensures reset if item prop changes

  if (!currentSegment) {
    return (
      <div className={cn('relative h-screen w-screen flex flex-col items-center justify-center snap-start overflow-hidden bg-destructive text-destructive-foreground p-4', className)}>
        Error: Content item has no segments.
      </div>
    );
  }

  const handleLike = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href)
      .then(() => {
        toast({ title: "Link Copied!", description: "Content link copied to clipboard." });
      })
      .catch(err => {
        toast({ title: "Error", description: "Could not copy link.", variant: "destructive" });
        console.error('Failed to copy: ', err);
      });
  };
  
  const handleReport = () => {
    toast({ title: "Content Reported", description: "Thank you for your feedback." });
  };

  const stopSpeechAndChangeSegment = (newIndexCallback: (prev: number) => number) => {
    if (speechSynthesis.speaking) {
      speechSynthesis.cancel();
      setIsCurrentlySpeaking(false);
    }
    setCurrentSegmentIndex(newIndexCallback);
  };

  const goToPreviousSegment = () => {
    stopSpeechAndChangeSegment(prev => (prev === 0 ? item.segments.length - 1 : prev - 1));
  };

  const goToNextSegment = () => {
    stopSpeechAndChangeSegment(prev => (prev === item.segments.length - 1 ? 0 : prev + 1));
  };

  const toggleTTS = () => {
    setIsTTSEnabledByUser(prev => !prev);
    if (isTTSEnabledByUser && speechSynthesis.speaking) { // If it was enabled and speaking, now it's being disabled
      speechSynthesis.cancel();
      setIsCurrentlySpeaking(false);
    }
  };

  return (
    <div className={cn('relative h-screen w-screen flex flex-col items-center justify-center snap-start overflow-hidden', className)}>
      {currentSegment.imageUrl && (
        <Image
          src={currentSegment.imageUrl}
          alt=""
          fill
          sizes="100vw"
          className="z-0 object-cover"
          key={item.id + '-' + currentSegmentIndex}
          priority={isActive} // Prioritize loading image for active slide
          data-ai-hint="abstract background"
        />
      )}
      <div className="absolute inset-0 bg-black/50 z-10" />

      <div className="relative z-20 flex flex-col items-center justify-between h-full w-full p-4 md:p-8 text-center">
        
        <div className="flex-grow flex items-center justify-center">
          <p className="text-xl md:text-3xl font-semibold text-primary-foreground shadow-lg max-w-3xl p-4 bg-black/30 backdrop-blur-sm rounded-lg">
            {currentSegment.text}
          </p>
        </div>

        {currentSegment.audioUrl && (
          <div className="mb-4 w-full max-w-lg">
            <AudioPlayer src={currentSegment.audioUrl} key={item.id + '-' + currentSegmentIndex + '-audio'}/>
          </div>
        )}
      </div>

      {item.segments.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center justify-center space-x-1 bg-black/30 backdrop-blur-sm p-1.5 rounded-full">
          <IconButton
            icon={ChevronLeft}
            onClick={goToPreviousSegment}
            tooltip="Previous Segment"
            variant="ghost"
            size="sm"
            className="text-primary-foreground"
          />
          <div className="flex items-center">
            {item.segments.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => stopSpeechAndChangeSegment(() => index)}
                aria-label={`Go to segment ${index + 1} of ${item.segments.length}`}
                aria-current={currentSegmentIndex === index ? 'true' : undefined}
                className="flex h-6 w-6 items-center justify-center"
              >
                <Dot
                  className={cn(
                    'h-3 w-3',
                    currentSegmentIndex === index ? 'text-primary fill-primary' : 'text-primary-foreground/50 hover:text-primary-foreground'
                  )}
                />
              </button>
            ))}
          </div>
          <IconButton
            icon={ChevronRight}
            onClick={goToNextSegment}
            tooltip="Next Segment"
            variant="ghost"
            size="sm"
            className="text-primary-foreground"
          />
        </div>
      )}

      <div className="absolute right-4 md:right-8 bottom-4 md:bottom-8 z-20 flex flex-col space-y-4">
         <div className="flex flex-col items-center">
          <IconButton
            icon={isTTSEnabledByUser ? Speaker : VolumeX}
            onClick={toggleTTS}
            tooltip={isTTSEnabledByUser ? "Disable Text-to-Speech" : "Enable Text-to-Speech"}
            variant="ghost"
            className={cn(
              'text-primary-foreground hover:text-accent',
              isTTSEnabledByUser ? (isCurrentlySpeaking ? 'text-accent drop-shadow-neon-accent animate-pulse' : 'text-accent drop-shadow-neon-accent') : 'drop-shadow-neon-accent'
            )}
          />
           <span className="text-xs text-primary-foreground">{isTTSEnabledByUser ? (isCurrentlySpeaking ? "Speaking" : "Enabled") : "TTS Off"}</span>
        </div>
        <div className="flex flex-col items-center">
          <IconButton
            icon={Heart}
            onClick={handleLike}
            tooltip="Like"
            variant="ghost"
            className={cn(
              'text-primary-foreground hover:text-red-500',
              isLiked ? 'text-red-500 fill-red-500 drop-shadow-neon-accent' : 'drop-shadow-neon-accent'
            )}
          />
          <span className="text-sm text-primary-foreground">{likes}</span>
        </div>
        <div className="flex flex-col items-center">
          <IconButton icon={MessageCircle} onClick={() => toast({title: "Comments", description: "Comments feature coming soon!"})} tooltip="Comments" variant="ghost" className="text-primary-foreground drop-shadow-neon-accent"/>
          <span className="text-sm text-primary-foreground">0</span>
        </div>
        <div className="flex flex-col items-center">
          <IconButton icon={Share2} onClick={handleShare} tooltip="Share" variant="ghost" className="text-primary-foreground drop-shadow-neon-accent"/>
          <span className="text-sm text-primary-foreground">{item.shares}</span>
        </div>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <IconButton icon={Flag} tooltip="Report" variant="ghost" className="text-primary-foreground hover:text-destructive drop-shadow-neon-accent" />
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Report Content</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to report this content as potentially harmful or inappropriate?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleReport} className="bg-destructive hover:bg-destructive/90">
                Report
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default ContentItem;
