'use client';

import { format } from 'date-fns';
import Header from "@/components/layout/header";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableCaption,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/types";
import { useOrders } from '@/hooks/use-orders';
import CopyButton from '@/components/admin/copy-button';
import { Skeleton } from '@/components/ui/skeleton';

export default function AdminPage() {
    const { orders, loading } = useOrders();

    const getStatusBadgeVariant = (status: OrderStatus) => {
        switch (status) {
            case 'delivered':
                return 'default';
            case 'shipped':
                return 'secondary';
            case 'pending':
                return 'destructive';
            default:
                return 'outline';
        }
    };

    const getStatusBadgeClass = (status: OrderStatus) => {
        switch (status) {
            case 'delivered':
                return 'bg-green-500/80';
            case 'shipped':
                return 'bg-blue-500/80';
            case 'pending':
                return 'bg-yellow-500/80';
            default:
                return '';
        }
    };

    const getStatusText = (status: OrderStatus) => {
        switch (status) {
            case 'delivered':
                return 'تم التوصيل';
            case 'shipped':
                return 'تم الشحن';
            case 'pending':
                return 'قيد الانتظار';
        }
    }

    return (
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold font-headline mb-6">لوحة التحكم - الطلبات</h1>
            <div className="border rounded-lg shadow-sm overflow-hidden bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>الاسم الكامل</TableHead>
                    <TableHead>الهاتف</TableHead>
                    <TableHead>البريد الإلكتروني</TableHead>
                    <TableHead>المدينة</TableHead>
                    <TableHead>العنوان</TableHead>
                    <TableHead>تاريخ الطلب</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    Array.from({ length: 3 }).map((_, i) => (
                      <TableRow key={i}>
                        <TableCell colSpan={7}>
                          <Skeleton className="h-8 w-full" />
                        </TableCell>
                      </TableRow>
                    ))
                  ) : orders.length > 0 ? (
                    orders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium">
                          <CopyButton text={`${order.firstName} ${order.lastName}`} />
                        </TableCell>
                        <TableCell>
                          <CopyButton text={order.phone} />
                        </TableCell>
                         <TableCell>
                          <CopyButton text={order.email} />
                        </TableCell>
                        <TableCell>
                           <CopyButton text={order.city} />
                        </TableCell>
                        <TableCell>
                            <CopyButton text={order.address} />
                        </TableCell>
                        <TableCell>
                            <span className="whitespace-nowrap">{format(order.createdAt.toDate(), 'yyyy-MM-dd HH:mm')}</span>
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant={getStatusBadgeVariant(order.status)}
                            className={getStatusBadgeClass(order.status)}
                          >
                            {getStatusText(order.status)}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                        <TableCell colSpan={7} className="text-center py-12">
                            لا توجد طلبات بعد.
                        </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </main>
        </div>
      );
}
