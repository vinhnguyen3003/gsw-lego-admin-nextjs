import { ImageLoader, ImageProps } from "next/image";

import imageLoader from "@/utils/image-loader";

import { ImageCustom } from ".";

interface ImageWithLoaderProps extends ImageProps {
  loader?: ImageLoader;
}

export const ImageWithLoader = (props: ImageWithLoaderProps) => {
  const { loader = imageLoader, ...rest } = props;
  return <ImageCustom loader={loader} {...rest} />;
};
