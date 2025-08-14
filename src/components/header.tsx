import { Landmark } from 'lucide-react';

export function Header() {
  return (
    <header className="py-4 border-b">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
            <Landmark className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary font-headline">Cymbal Bank</span>
        </div>
      </div>
    </header>
  );
}
