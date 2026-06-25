
import AppHeader from '@/components/app-header';
import { CreateContentForm } from '@/components/create-content-form';

export default function CreatePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
      <main className="flex-grow flex flex-col items-center justify-start p-4 pt-24 w-full"> {/* Adjusted styling */}
        <CreateContentForm />
      </main>
    </div>
  );
}
