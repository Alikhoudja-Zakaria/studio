import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ProductDisplay() {
  const productImage = PlaceHolderImages.find(img => img.id === 'product-image');
  const productName = 'المنتج العصري';
  const productPrice = '199.00 د.م'; // Moroccan Dirham
  const productDescription = 'هذا المنتج هو الحل الأمثل لاحتياجاتك اليومية. تصميم أنيق وجودة عالية تجعله الخيار الأول للكثيرين. اطلبه الآن واستفد من عرض خاص!';

  return (
    <Card className="overflow-hidden shadow-lg">
      <CardHeader className="p-0">
        {productImage && (
          <div className="aspect-square w-full relative">
            <Image 
              src={productImage.imageUrl} 
              alt={productImage.description} 
              fill
              className="object-cover"
              data-ai-hint={productImage.imageHint}
            />
          </div>
        )}
      </CardHeader>
      <CardContent className="p-6">
        <CardTitle className="text-3xl font-headline mb-2">{productName}</CardTitle>
        <CardDescription className="text-base">
          {productDescription}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-6 bg-primary/10">
        <div className="text-3xl font-bold text-accent">{productPrice}</div>
      </CardFooter>
    </Card>
  );
}
