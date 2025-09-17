'use client';

import { useState, useTransition } from 'react';
import { useRouter } from 'next/navigation';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { submitOrder } from '@/lib/actions';
import { Send } from 'lucide-react';

type State = {
    message?: string;
    errors?: {
        firstName?: string[];
        lastName?: string[];
        phone?: string[];
        email?: string[];
        city?: string[];
        address?: string[];
    };
}

export default function OrderForm() {
  const { toast } = useToast();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [state, setState] = useState<State | undefined>();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    startTransition(async () => {
        const result = await submitOrder(undefined, formData);
        
        if (result?.errors) {
            setState({ errors: result.errors });
        } else if (result?.message) {
            toast({
                title: 'خطأ',
                description: result.message,
                variant: 'destructive',
            });
        }
    });
  };


  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-3xl font-headline">املأ معلوماتك لإتمام الطلب</CardTitle>
        <CardDescription>الرجاء إدخال معلومات صحيحة لضمان وصول طلبك.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">الاسم</Label>
              <Input id="firstName" name="firstName" placeholder="مثال: محمد" />
              {state?.errors?.firstName && <p className="text-sm text-destructive">{state.errors.firstName[0]}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">اللقب</Label>
              <Input id="lastName" name="lastName" placeholder="مثال: العلوي" />
              {state?.errors?.lastName && <p className="text-sm text-destructive">{state.errors.lastName[0]}</p>}
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="phone">رقم الهاتف</Label>
            <Input id="phone" name="phone" type="tel" placeholder="مثال: 0612345678" />
            {state?.errors?.phone && <p className="text-sm text-destructive">{state.errors.phone[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">البريد الإلكتروني</Label>
            <Input id="email" name="email" type="email" placeholder="example@email.com" />
            {state?.errors?.email && <p className="text-sm text-destructive">{state.errors.email[0]}</p>}
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="city">المدينة</Label>
            <Input id="city" name="city" placeholder="مثال: الدار البيضاء" />
            {state?.errors?.city && <p className="text-sm text-destructive">{state.errors.city[0]}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">العنوان</Label>
            <Input id="address" name="address" placeholder="مثال: شارع الحرية، رقم 123" />
            {state?.errors?.address && <p className="text-sm text-destructive">{state.errors.address[0]}</p>}
          </div>

          <Button type="submit" disabled={isPending} className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg py-6">
            <Send className="ms-2 h-5 w-5" />
            {isPending ? 'جاري الإرسال...' : 'إرسال الطلب'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
