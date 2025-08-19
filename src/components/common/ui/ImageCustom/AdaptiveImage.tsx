import { ImageProps } from "next/image";

import { ImageCustom } from ".";
import { ImageWithFallback } from "./ImageWithFallback";

interface AdaptiveImageProps extends ImageProps {
  imageFallbackProps?: ImageProps;
  imageCustomProps?: ImageProps;
}

export const AdaptiveImage = (props: AdaptiveImageProps) => {
  const { src, alt, imageFallbackProps, imageCustomProps, ...rest } = props;

  if (!src) {
    return (
      <ImageWithFallback
        src={src}
        alt={alt}
        {...imageFallbackProps}
        {...rest}
      />
    );
  }

  return <ImageCustom src={src} alt={alt} {...imageCustomProps} {...rest} />;
};
