export default function ImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  return `https://cdn.csgold.bet${src}?w=${width}&q=${quality || 75}`;
}
