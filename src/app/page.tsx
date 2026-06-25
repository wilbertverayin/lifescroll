import AppHeader from '@/components/app-header';
import ContentFeed from '@/components/content-feed';

export default function HomePage() {
  return (
    <main className="relative min-h-screen flex flex-col">
      <AppHeader />
      <ContentFeed />
    </main>
  );
}
