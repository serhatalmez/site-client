export default function myImageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality: number;
}) {
  let query = "";

  if (!src.includes("cdn.csgold.bet")) {
    query = `?w=${width}&q=${quality || 75}`;
  }

  return `${src}${query}`;
}
