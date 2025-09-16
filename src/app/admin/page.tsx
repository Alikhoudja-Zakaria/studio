import Header from "@/components/layout/header";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import type { Order } from "@/lib/types";

const mockOrders: (Order & { id: string; date: string; status: 'pending' | 'shipped' | 'delivered' })[] = [
    {
      id: "ORD001",
      firstName: "أحمد",
      lastName: "العلمي",
      phone: "0611223344",
      email: "ahmed@example.com",
      city: "الرباط",
      address: "شارع النصر، بناية 5، شقة 10",
      date: "2023-10-26",
      status: "delivered",
    },
    {
      id: "ORD002",
      firstName: "فاطمة",
      lastName: "الزهراوي",
      phone: "0655667788",
      email: "fatima@example.com",
      city: "الدار البيضاء",
      address: "حي الأمل، زنقة 15، رقم 3",
      date: "2023-10-27",
      status: "shipped",
    },
    {
      id: "ORD003",
      firstName: "يوسف",
      lastName: "المرابط",
      phone: "0699887766",
      email: "youssef@example.com",
      city: "مراكش",
      address: "ساحة جامع الفنا، قرب مقهى فرنسا",
      date: "2023-10-28",
      status: "pending",
    },
];

export default function AdminPage() {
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
                    <TableHead>المدينة</TableHead>
                    <TableHead>العنوان</TableHead>
                    <TableHead>التاريخ</TableHead>
                    <TableHead>الحالة</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.firstName} {order.lastName}</TableCell>
                      <TableCell>{order.phone}</TableCell>
                      <TableCell>{order.city}</TableCell>
                      <TableCell>{order.address}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>
                      <Badge 
                        variant={order.status === 'delivered' ? 'default' : order.status === 'shipped' ? 'secondary' : 'destructive'}
                        className={
                            order.status === 'delivered' ? 'bg-green-500/80' : 
                            order.status === 'shipped' ? 'bg-blue-500/80' : 
                            'bg-yellow-500/80'
                        }
                      >
                        {
                            order.status === 'delivered' ? 'تم التوصيل' : 
                            order.status === 'shipped' ? 'تم الشحن' : 
                            'قيد الانتظار'
                        }
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </main>
        </div>
      );
}
