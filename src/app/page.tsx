import AppHeader from '@/components/app-header';
import ContentFeed from '@/components/content-feed';

export default function HomePage() {
  return (
    <main>
      <h1 className="sr-only">ChromaScroll demo feed</h1>
      <AppHeader className="fixed inset-x-0 top-0 z-40" />
      <ContentFeed />
    </main>
  );
}
