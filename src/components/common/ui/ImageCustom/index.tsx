import Image, { ImageProps } from "next/image";

interface Props extends ImageProps {
  className?: string;
}

export const ImageCustom = (props: Props) => {
  const {
    alt = "",
    height,
    width,
    loading = undefined,
    priority = false,
    quality = 80,
    src,
    className,
    ...rest
  } = props;
  return (
    <Image
      alt={alt}
      src={src}
      width={width}
      height={height}
      loading={loading}
      priority={priority}
      quality={quality}
      className={className}
      {...rest}
    />
  );
};
