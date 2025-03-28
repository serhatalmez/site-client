export default function myImageLoader({
  src,
  width,
  height,
  quality,
}: {
  src: string;
  width: number;
  height: number;
  quality: number;
}) {
  return `${src}?w=${width || "auto"}?h=${height || "auto"}&q=${quality || 75}`;
}
