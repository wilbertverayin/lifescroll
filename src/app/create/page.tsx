import type { Metadata } from 'next';
import AppHeader from '@/components/app-header';
import { CreateContentForm } from '@/components/create-content-form';

export const metadata: Metadata = { title: 'Create a post, ChromaScroll' };

export default function CreatePage() {
  return (
    <>
      <AppHeader creating />
      <main className="mx-auto max-w-6xl px-4 pb-16 pt-6 md:px-8">
        <CreateContentForm />
      </main>
    </>
  );
}
