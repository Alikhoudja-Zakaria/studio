import Header from "@/components/layout/header";
import OrderForm from "@/components/order/order-form";
import ProductDisplay from "@/components/order/product-display";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-12">
          <ProductDisplay />
          <OrderForm />
        </div>
      </main>
      <footer className="py-4 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} اطلب بسهولة. جميع الحقوق محفوظة.
      </footer>
    </div>
  );
}
