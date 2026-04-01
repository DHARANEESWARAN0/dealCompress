'use client';

import { useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Card } from '@/components/ui/card';

interface ProductImageGalleryProps {
  images: { imageUrl: string; imageHint: string }[];
}

export function ProductImageGallery({ images }: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);

  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div className="grid gap-4">
      <Card className="relative aspect-square w-full overflow-hidden rounded-lg">
        <Image
          src={images[selectedImage].imageUrl}
          alt={`Product image ${selectedImage + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          data-ai-hint={images[selectedImage].imageHint}
          priority
        />
      </Card>
      <div className="grid grid-cols-5 gap-2">
        {images.map((image, index) => (
          <Card
            key={index}
            onClick={() => setSelectedImage(index)}
            className={cn(
              'overflow-hidden aspect-square relative cursor-pointer transition-all',
              selectedImage === index
                ? 'ring-2 ring-primary ring-offset-2'
                : 'hover:opacity-80'
            )}
          >
            <Image
              src={image.imageUrl}
              alt={`Thumbnail ${index + 1}`}
              fill
              className="object-cover"
              sizes="10vw"
              data-ai-hint={image.imageHint}
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
