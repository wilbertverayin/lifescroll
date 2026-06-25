
export interface ContentSegment {
  imageUrl: string;
  text: string;
  audioUrl?: string;
}

export interface ContentItemData {
  id: string;
  segments: ContentSegment[];
  user: {
    name: string;
    avatarUrl: string;
  };
  likes: number;
  shares: number;
}
