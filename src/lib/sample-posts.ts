import type { ContentItemData } from '@/lib/types';

const texts: string[][] = [
  ['Three yellows, one inside the other. Look at the middle one for ten seconds.', 'The same three, other way round. The middle one has not changed.'],
  ['Blue on blue. The smallest square looks lit from behind.'],
  ['Which square is closest to you?', 'Now the outside is the inside. Did it move?'],
  ['Green next to green. The edges do most of the work.'],
  ['Half close your eyes. The pale one stays, the rest falls back.'],
  ['Three dark reds. Find the one your eye goes to first, then try to look at another.', 'Swapped. Is it still the same one?'],
  ['Look at this for half a minute, then look at a white wall.'],
  ['Turn your screen down slowly. See which square disappears first.'],
  ['Yellow again. It looks different after violet.'],
  ['Cover the middle square with your thumb. The other two look closer together.', 'Try it again with the order turned round.'],
  ['Last one. None of this was a picture of anything.'],
];

export const samplePosts: ContentItemData[] = texts.map((parts, index) => ({
  id: `${index + 1}`,
  segments: parts.map(text => ({ imageUrl: '', text })),
  user: { name: `User ${index + 1}`, avatarUrl: '' },
  likes: [120, 256, 98, 41, 77, 163, 29, 54, 112, 86, 205][index],
  shares: [15, 32, 5, 2, 9, 21, 4, 6, 13, 8, 27][index],
}));
