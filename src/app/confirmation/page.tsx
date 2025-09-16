'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Home } from 'lucide-react';

function ConfirmationContent() {
  const searchParams = useSearchParams();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center">
          <div className="mx-auto bg-green-100 rounded-full p-4 w-24 h-24 flex items-center justify-center">
            <CheckCircle className="h-16 w-16 text-green-600" />
          </div>
          <CardTitle className="text-3xl font-headline mt-4">تم استلام طلبك بنجاح!</CardTitle>
          <CardDescription className="text-lg">
            شكراً لثقتكم. سيتم معالجة طلبكم في أقرب وقت ممكن.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border-t pt-6 mt-2">
            <h3 className="text-xl font-bold mb-4">ملخص الطلب:</h3>
            <div className="space-y-3 text-base">
              <div className="flex justify-between">
                <span className="font-semibold">الاسم الكامل:</span>
                <span>{searchParams.get('firstName')} {searchParams.get('lastName')}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">رقم الهاتف:</span>
                <span>{searchParams.get('phone')}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">البريد الإلكتروني:</span>
                <span>{searchParams.get('email')}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">المدينة:</span>
                <span>{searchParams.get('city')}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold">العنوان:</span>
                <span>{searchParams.get('address')}</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-6 text-center">
              تم إرسال تفاصيل طلبك إلى نظامنا (محاكاة ناجحة للإرسال إلى Firebase).
            </p>
          </div>
          <div className="mt-8 text-center">
            <Button asChild size="lg">
              <Link href="/">
                <Home className="ms-2 h-5 w-5" />
                العودة إلى الصفحة الرئيسية
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


export default function ConfirmationPage() {
    return (
        <Suspense fallback={<div>جار التحميل...</div>}>
            <ConfirmationContent />
        </Suspense>
    )
}
