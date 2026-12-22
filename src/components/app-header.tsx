import Link from 'next/link';
import { cn } from '@/lib/utils';

interface AppHeaderProps {
  className?: string;
  creating?: boolean;
}

const AppHeader: React.FC<AppHeaderProps> = ({ className, creating }) => (
  <header
    className={cn('flex items-center justify-between gap-4 px-4 pb-3 pt-[calc(12px+env(safe-area-inset-top))] text-[color:var(--on)] transition-colors md:px-10', className)}
  >
    <div className="flex flex-col md:flex-row md:items-center md:gap-6">
      <Link href="/" className="-my-1.5 py-1.5 text-2xl font-semibold leading-8 tracking-tight">ChromaScroll</Link>
      <p className="text-base leading-5">Demo, nothing is saved</p>
    </div>
    <Link href={creating ? '/' : '/create'} className="flex min-h-12 items-center border-2 border-current px-4 font-medium hover:underline hover:underline-offset-4">
      {creating ? 'Back to the feed' : 'Create'}
    </Link>
  </header>
);

export default AppHeader;
