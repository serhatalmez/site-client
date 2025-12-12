import { generateLayoutMetadata } from "@/lib/generate-layout";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/tos");

  return data;
}

export default function TOSLayout({ children }: { children: React.ReactNode }) {
  return <div className="main-padding">{children}</div>;
}
