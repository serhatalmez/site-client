export default function ImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}) {
  if (src.startsWith("assets")) {
    return `https://cdn.csgold.bet${src}?w=${width}&q=${quality || 75}`;
  } else if (src.startsWith("https://")) {
    return src;
  }

  return `https://cdn.csgold.bet${src}?w=${width}&q=${quality || 75}`;
}
