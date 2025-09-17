import { z } from 'zod';
import { Timestamp } from 'firebase/firestore';

export const orderSchema = z.object({
  firstName: z.string().min(2, { message: 'الاسم مطلوب' }),
  lastName: z.string().min(2, { message: 'اللقب مطلوب' }),
  phone: z.string().min(8, { message: 'رقم هاتف صحيح مطلوب' }),
  email: z.string().email({ message: 'بريد إلكتروني صحيح مطلوب' }),
  city: z.string().min(2, { message: 'المدينة مطلوبة' }),
  address: z.string().min(5, { message: 'العنوان مطلوب' }),
});

export type Order = z.infer<typeof orderSchema>;

export type OrderStatus = 'pending' | 'shipped' | 'delivered';

export type OrderWithMeta = Order & {
    id: string;
    createdAt: Timestamp;
    status: OrderStatus;
};
