import type { ImgHTMLAttributes } from 'react';
import dimensions from '../../data/imageDimensions.json';
type Metadata = {width:number;height:number;widths:number[]};
const images:Record<string,Metadata>=dimensions;
export function ResponsiveImage({src, sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw', loading='lazy', fetchPriority, ...props}:ImgHTMLAttributes<HTMLImageElement>) {
  const image=src ? images[src] : undefined;
  const srcSet=image ? [...image.widths.map(width=>src!.replace('/assets/images/','/assets/responsive/').replace(/\.webp$/,`-${width}.webp`) + ` ${width}w`),`${src} ${image.width}w`].join(', ') : undefined;
  return <img {...props} src={src} srcSet={srcSet} sizes={srcSet?sizes:undefined} width={image?.width || props.width} height={image?.height || props.height} loading={fetchPriority==='high'?'eager':loading} decoding="async" fetchPriority={fetchPriority} />;
}
