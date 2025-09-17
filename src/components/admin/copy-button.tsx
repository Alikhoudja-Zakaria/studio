
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Check, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

type CopyButtonProps = {
  text: string;
};

export default function CopyButton({ text }: CopyButtonProps) {
  const [isCopied, setIsCopied] = useState(false);
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setIsCopied(true);
      toast({ title: 'تم النسخ!', description: 'تم نسخ المعلومات بنجاح.' });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast({ title: 'خطأ', description: 'فشل النسخ إلى الحافظة.', variant: 'destructive' });
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="flex items-center gap-2 group">
      <span className="truncate">{text}</span>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleCopy}
        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
      >
        {isCopied ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
      </Button>
    </div>
  );
}
