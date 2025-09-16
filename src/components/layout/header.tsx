import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingBag, UserCog } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm sticky top-0 z-10 border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <ShoppingBag className="h-7 w-7 text-accent" />
            <span className="text-xl font-bold font-headline">اطلب بسهولة</span>
          </Link>
          <nav>
            <Button variant="ghost" asChild>
              <Link href="/admin">
                <UserCog className="ms-2 h-5 w-5" />
                لوحة التحكم
              </Link>
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
