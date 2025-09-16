'use server';

import { redirect } from 'next/navigation';
import { orderSchema, type Order } from '@/lib/types';
import { db } from '@/lib/firebase';
import { collection, addDoc } from "firebase/firestore";

export async function submitOrder(prevState: any, formData: FormData) {
  const parsed = orderSchema.safeParse({
    firstName: formData.get('firstName'),
    lastName: formData.get('lastName'),
    phone: formData.get('phone'),
    email: formData.get('email'),
    city: formData.get('city'),
    address: formData.get('address'),
  });

  if (!parsed.success) {
    return {
      message: 'يرجى تصحيح الأخطاء والمحاولة مرة أخرى.',
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  const orderData = parsed.data;

  try {
    // In a real app, you would save this to Firebase
    // For now, we simulate it.
    // const docRef = await addDoc(collection(db, "orders"), orderData);
    console.log("Order submitted (simulation):", orderData);
    // console.log("Document written with ID: ", docRef.id);
  } catch (e) {
    console.error("Error adding document: ", e);
    return {
      message: 'حدث خطأ أثناء إرسال الطلب. الرجاء المحاولة مرة أخرى.',
      errors: {},
    };
  }
  
  const params = new URLSearchParams();
  Object.entries(orderData).forEach(([key, value]) => {
    params.append(key, value);
  });

  redirect(`/confirmation?${params.toString()}`);
}
