'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface ColorSquaresProps {
  text?: string;
  imageUrl?: string;
  priority?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function ColorSquares({ text = '', imageUrl, priority, className, children }: ColorSquaresProps) {
  const [brokenUrl, setBrokenUrl] = useState('');
  const showImage = Boolean(imageUrl) && imageUrl !== brokenUrl;
  const size = showImage || text.length > 220 ? 'small' : text.length > 100 ? 'medium' : 'large';

  return (
    <div className={cn('squares', className)}>
      <div className="square-inner">
        {showImage && imageUrl && (
          <div className="relative min-h-0 flex-1">
            <Image src={imageUrl} alt="" fill sizes="60vw" className="object-cover" priority={priority} onError={() => setBrokenUrl(imageUrl)} />
          </div>
        )}
        {text && <p className={cn('square-text', size)}>{text}</p>}
        {children}
      </div>
    </div>
  );
}
