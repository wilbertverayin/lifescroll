
'use client';

import type React from 'react';
import { useState, useEffect, useCallback, useRef } from 'react';
import type { ContentItemData } from '@/lib/types';
import ContentItem from './content-item';
import { Loader2 } from 'lucide-react';

const initialMockData: ContentItemData[] = [
  {
    id: '1',
    segments: [
      {
        imageUrl: 'https://placehold.co/1920x1080.png',
        text: 'Vibrant hues dance in the digital ether. Welcome to ChromaScroll! (Part 1)',
        audioUrl: undefined,
      },
      {
        imageUrl: 'https://placehold.co/1920x1080.png',
        text: 'This is the second part of the first amazing content. (Part 2)',
        audioUrl: undefined,
      }
    ],
    user: { name: 'User One', avatarUrl: 'https://placehold.co/40x40.png' },
    likes: 120,
    shares: 15,
  },
  {
    id: '2',
    segments: [
      {
        imageUrl: 'https://placehold.co/1920x1080.png',
        text: 'Explore endless creativity, one scroll at a time. Single segment item.',
        audioUrl: undefined,
      }
    ],
    user: { name: 'User Two', avatarUrl: 'https://placehold.co/40x40.png' },
    likes: 256,
    shares: 32,
  },
  {
    id: '3',
    segments: [
      {
        imageUrl: 'https://placehold.co/1920x1080.png',
        text: 'Let the rhythm guide your journey through colors and sounds. (Segment 1)',
        audioUrl: undefined,
      },
      {
        imageUrl: 'https://placehold.co/1920x1080.png',
        text: 'And continue the journey with more vibrant sounds. (Segment 2)',
        audioUrl: undefined,
      }
    ],
    user: { name: 'Audio Fan', avatarUrl: 'https://placehold.co/40x40.png' },
    likes: 98,
    shares: 5,
  },
];

const fetchMoreMockData = async (offset: number): Promise<ContentItemData[]> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newData: ContentItemData[] = Array.from({ length: 2 }).map((_, i) => {
        const itemId = offset + i + 4;
        const numSegments = Math.random() > 0.5 ? 2 : 1;
        return {
          id: `${itemId}`,
          segments: Array.from({ length: numSegments }).map((__, segIdx) => ({
            imageUrl: `https://placehold.co/1920x1080.png`,
            text: `Dynamically loaded content item #${itemId}, segment ${segIdx+1}. Experience the flow!`,
            audioUrl: undefined,
          })),
          user: { name: `User ${itemId}`, avatarUrl: `https://placehold.co/40x40.png` },
          likes: Math.floor(Math.random() * 300),
          shares: Math.floor(Math.random() * 50),
        };
      });
      resolve(newData);
    }, 1000);
  });
};


const ContentFeed: React.FC = () => {
  const [items, setItems] = useState<ContentItemData[]>(initialMockData);
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    itemRefs.current = itemRefs.current.slice(0, items.length);
  }, [items.length]);

  useEffect(() => {
    if (items.length > 0 && activeItemId === null) {
      setActiveItemId(items[0].id);
    }
  }, [items, activeItemId]);

  const loadMoreItems = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    const newItems = await fetchMoreMockData(items.length);
    if (newItems.length === 0) {
      setHasMore(false);
    }
    setItems(prevItems => [...prevItems, ...newItems]);
    setIsLoading(false);
  }, [isLoading, hasMore, items.length]);

  useEffect(() => {
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      let currentActiveCandidate: string | null = null;
      let maxRatio = 0;

      entries.forEach(entry => {
        const itemId = (entry.target as HTMLElement).dataset.itemId;
        if (!itemId) return;

        if (entry.isIntersecting) {
          if (entry.intersectionRatio > maxRatio && entry.intersectionRatio >= 0.70) {
            maxRatio = entry.intersectionRatio;
            currentActiveCandidate = itemId;
          }
        }
      });
      
      if (currentActiveCandidate && currentActiveCandidate !== activeItemId) {
        setActiveItemId(currentActiveCandidate);
      } else if (!currentActiveCandidate && activeItemId && entries.some(e => (e.target as HTMLElement).dataset.itemId === activeItemId && !e.isIntersecting)) {
        // If current active item is no longer intersecting and no new candidate, clear activeItemId
        // This logic might need refinement if multiple items are partially visible.
        // For now, if the active item becomes non-intersecting, and nothing else is active, set to null.
        // Or, only set a new active item, and rely on ContentItem's isActive prop change to stop speech.
        const activeEntry = entries.find(e => (e.target as HTMLElement).dataset.itemId === activeItemId);
        if (activeEntry && !activeEntry.isIntersecting) {
             // This might be too aggressive if just scrolling past.
             // Let's rely on new active item taking over.
        }
      }


      const lastItemEntry = entries.find(entry => entry.target === itemRefs.current[items.length - 1]);
      if (lastItemEntry && lastItemEntry.isIntersecting && lastItemEntry.intersectionRatio > 0.1 && hasMore && !isLoading) {
        loadMoreItems();
      }
    };

    const observerOptions = {
      threshold: [0, 0.1, 0.5, 0.70, 0.75, 1.0], // More thresholds for better ratio tracking
      root: null, 
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const currentItemRefs = itemRefs.current;
    currentItemRefs.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      currentItemRefs.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
      observer.disconnect();
    };
  }, [items, hasMore, isLoading, loadMoreItems, activeItemId]);


  return (
    <div className="h-screen w-screen overflow-y-auto snap-y snap-mandatory scroll-smooth">
      {items.map((item, index) => (
        <div 
          key={item.id} 
          ref={el => itemRefs.current[index] = el}
          data-item-id={item.id}
          className="content-item-wrapper h-screen w-screen snap-start"
        >
          <ContentItem item={item} isActive={item.id === activeItemId} />
        </div>
      ))}
      {isLoading && (
        <div className="h-screen w-screen flex items-center justify-center snap-start bg-background">
          <Loader2 className="h-16 w-16 animate-spin text-accent" />
        </div>
      )}
      {!isLoading && !hasMore && items.length > 0 && (
         <div className="h-screen w-screen flex flex-col items-center justify-center snap-start bg-background p-8 text-center">
           <h2 className="text-2xl font-semibold text-accent mb-4">You've reached the end!</h2>
           <p className="text-foreground/80">No more content to load for now. Check back later or create your own!</p>
         </div>
      )}
       {!isLoading && items.length === 0 && !hasMore && (
        <div className="h-screen w-screen flex flex-col items-center justify-center snap-start bg-background p-8 text-center">
          <h2 className="text-3xl font-bold text-primary mb-4">Welcome to ChromaScroll!</h2>
          <p className="text-lg text-foreground/80 mb-6">It looks like there's no content here yet.</p>
          <p className="text-md text-muted-foreground">Why not be the first to create something amazing?</p>
        </div>
      )}
    </div>
  );
};

export default ContentFeed;
