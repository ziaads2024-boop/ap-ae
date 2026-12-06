import Image from 'next/image';
import { cn } from '@/lib/utils';
import type { SiteImage } from '@/content/images';

/** A site photo. All photos are CC0 (public domain), so no credit line is shown. */
export function CreditedImage({
  image, className, imgClassName, sizes = '(min-width: 1024px) 50vw, 100vw', priority = false,
}: {
  image: SiteImage;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  /** @deprecated captions are no longer shown */
  showCaption?: boolean;
  /** @deprecated credits are no longer shown */
  creditPosition?: 'overlay' | 'below';
}) {
  return (
    <figure className={cn('relative overflow-hidden', className)}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        className={cn('h-full w-full object-cover', imgClassName)}
      />
    </figure>
  );
}
