'use client';

import type React from 'react';
import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import type { ContentItemData } from '@/lib/types';
import { paletteFor, paletteStyle } from '@/lib/palettes';
import { samplePosts } from '@/lib/sample-posts';
import { ColorSquares } from '@/components/color-squares';
import { Button } from '@/components/ui/button';
import ContentItem from './content-item';

const FIRST_LOAD = 3;
const NEXT_LOAD = 2;

const fetchMoreSamplePosts = (offset: number): Promise<ContentItemData[]> =>
  new Promise(resolve => {
    setTimeout(() => resolve(samplePosts.slice(offset, offset + NEXT_LOAD)), 1000);
  });

const ContentFeed: React.FC = () => {
  const [items, setItems] = useState<ContentItemData[]>(samplePosts.slice(0, FIRST_LOAD));
  const [isLoading, setIsLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const feedRef = useRef<HTMLDivElement>(null);

  const loadMoreItems = useCallback(async () => {
    if (isLoading || !hasMore) return;
    setIsLoading(true);
    const newItems = await fetchMoreSamplePosts(items.length);
    setItems(previous => [...previous, ...newItems]);
    setHasMore(newItems.length === NEXT_LOAD);
    setIsLoading(false);
  }, [isLoading, hasMore, items.length]);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.find(entry => entry.isIntersecting);
      if (visible) setActiveIndex(Number((visible.target as HTMLElement).dataset.index));
    }, { root: feedRef.current, threshold: 0.6 });
    feedRef.current?.querySelectorAll('[data-index]').forEach(post => observer.observe(post));
    return () => observer.disconnect();
  }, [items.length, isLoading, hasMore]);

  useEffect(() => {
    if (activeIndex >= items.length - 1) void loadMoreItems();
  }, [activeIndex, items.length, loadMoreItems]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--on', paletteFor(activeIndex).ink);
    return () => { root.style.removeProperty('--on'); };
  }, [activeIndex]);

  const last = items.length;

  return (
    <div
      ref={feedRef}
      tabIndex={0}
      role="region"
      aria-label="Posts"
      className="h-dvh snap-y snap-mandatory overflow-y-auto overscroll-contain focus-visible:outline-offset-[-6px]"
    >
      {items.map((item, index) => (
        <ContentItem key={item.id} item={item} index={index} isActive={index === activeIndex} />
      ))}
      {isLoading && (
        <div className="post" data-index={last} style={paletteStyle(paletteFor(last))} role="status">
          <ColorSquares text="Loading more" />
        </div>
      )}
      {!isLoading && !hasMore && (
        <div className="post" data-index={last} style={paletteStyle(paletteFor(last))}>
          <ColorSquares text="That is every colour for now.">
            <div className="flex flex-wrap gap-3 px-5 pb-6 md:px-8">
              <Button variant="outline" onClick={() => feedRef.current?.scrollTo({ top: 0 })}>Back to the first</Button>
              <Button variant="outline" asChild><Link href="/create">Create your own</Link></Button>
            </div>
          </ColorSquares>
        </div>
      )}
    </div>
  );
};

export default ContentFeed;
