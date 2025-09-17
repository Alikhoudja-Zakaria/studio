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
  } from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from "@/components/ui/badge";
import type { OrderStatus } from "@/lib/types";
import { useOrders } from '@/hooks/use-orders';
import CopyButton from '@/components/admin/copy-button';
import { Skeleton } from '@/components/ui/skeleton';
import { AtSign, Calendar, Home, MapPin, Phone, User } from 'lucide-react';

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

    const renderSkeletons = () => (
        Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="md:hidden">
                <Card className="mb-4">
                    <CardHeader>
                        <Skeleton className="h-6 w-3/4" />
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                        <Skeleton className="h-5 w-full" />
                    </CardContent>
                </Card>
            </div>
        ))
    );


    return (
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold font-headline mb-6">لوحة التحكم - الطلبات</h1>
            
            {/* Mobile View: Cards */}
            <div className="md:hidden">
                {loading ? (
                    renderSkeletons()
                ) : orders.length > 0 ? (
                    orders.map(order => (
                        <Card key={order.id} className="mb-4 shadow-md">
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span>{`${order.firstName} ${order.lastName}`}</span>
                                    <Badge 
                                        variant={getStatusBadgeVariant(order.status)}
                                        className={`text-xs ${getStatusBadgeClass(order.status)}`}
                                    >
                                        {getStatusText(order.status)}
                                    </Badge>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3 text-sm">
                                <div className="flex items-center gap-3">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <CopyButton text={order.phone} />
                                </div>
                                <div className="flex items-center gap-3">
                                    <AtSign className="h-4 w-4 text-muted-foreground" />
                                    <CopyButton text={order.email} />
                                </div>
                                <div className="flex items-center gap-3">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <CopyButton text={order.city} />
                                </div>
                                <div className="flex items-center gap-3">
                                    <Home className="h-4 w-4 text-muted-foreground" />
                                    <CopyButton text={order.address} />
                                </div>
                                <div className="flex items-center gap-3 text-muted-foreground pt-2">
                                    <Calendar className="h-4 w-4" />
                                    <span>{format(order.createdAt.toDate(), 'yyyy-MM-dd HH:mm')}</span>
                                </div>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <p className="text-center py-12">لا توجد طلبات بعد.</p>
                )}
            </div>

            {/* Desktop View: Table */}
            <div className="hidden md:block border rounded-lg shadow-sm overflow-hidden bg-card">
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
