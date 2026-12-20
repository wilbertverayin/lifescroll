import AppHeader from '@/components/app-header';
import ContentFeed from '@/components/content-feed';

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <h1 className="sr-only">ChromaScroll demo feed</h1>
      <AppHeader />
      <ContentFeed />
    </main>
  );
}
