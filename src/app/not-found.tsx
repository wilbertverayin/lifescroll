import Link from 'next/link';
import AppHeader from '@/components/app-header';
import { ColorSquares } from '@/components/color-squares';
import { Button } from '@/components/ui/button';
import { paletteFor, paletteStyle } from '@/lib/palettes';

export default function NotFound() {
  return (
    <div className="post" style={paletteStyle(paletteFor(2))}>
      <AppHeader className="absolute inset-x-0 top-0" />
      <ColorSquares text="This page does not exist.">
        <Button asChild className="mx-5 self-start md:mx-8"><Link href="/">Go to the feed</Link></Button>
      </ColorSquares>
    </div>
  );
}
