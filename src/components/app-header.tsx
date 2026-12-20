import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlusCircle, RadioTower } from 'lucide-react'; // RadioTower for a "scroll" like feel.
import { cn } from '@/lib/utils';

interface AppHeaderProps {
  className?: string;
}

const AppHeader: React.FC<AppHeaderProps> = ({ className }) => {
  return (
    <header className={cn("fixed top-0 left-0 right-0 z-50 p-4 bg-background/70 backdrop-blur-md shadow-lg", className)}>
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-2">
        <Link href="/" className="flex items-center space-x-2">
          <RadioTower className="h-8 w-8 text-primary drop-shadow-neon-primary" />
          <span className="text-2xl font-bold text-primary-foreground font-headline">
            Chroma<span className="text-primary">Scroll</span>
          </span>
        </Link>
        <p className="rounded-full border border-border bg-background/80 px-3 py-1 text-xs text-foreground">
          Demo: sample data, nothing is saved
        </p>
        <Button asChild variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90 drop-shadow-md hover:drop-shadow-lg transition-all">
          <Link href="/create">
            <PlusCircle className="mr-2 h-5 w-5" />
            Create
          </Link>
        </Button>
      </div>
    </header>
  );
};

export default AppHeader;
