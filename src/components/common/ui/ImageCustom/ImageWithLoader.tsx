import { ImageLoader, ImageProps } from "next/image";

import { ImageCustom } from ".";

interface LoaderProps {
  src: string;
  width: number;
  quality?: number;
}

export const imageLoader = (props: LoaderProps) => {
  const { src, width, quality = 80 } = props;
  return `${process.env.NEXT_PUBLIC_STATIC_IMAGE_URL}/assets/${src}?w=${width}&q=${quality}`;
};

interface ImageWithLoaderProps extends ImageProps {
  loader?: ImageLoader;
}

export const ImageWithLoader = (props: ImageWithLoaderProps) => {
  const { loader = imageLoader, ...rest } = props;
  return <ImageCustom loader={loader} {...rest} />;
};
