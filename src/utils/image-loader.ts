import { STATIC_IMAGE_URL } from "./common";

interface LoaderProps {
  src: string;
  width: number;
  quality?: number;
}

const imageLoader = (props: LoaderProps) => {
  const { src, width, quality = 80 } = props;
  return `${STATIC_IMAGE_URL}/${src}?w=${width}&q=${quality}`;
};

export default imageLoader;

export const originalImageLoader = ({ src, width, quality }: LoaderProps) => {
  return `${src}?w=${width}&q=${quality || 80}`;
};
