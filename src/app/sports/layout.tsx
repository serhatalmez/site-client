import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-metadata";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/sports");

  return data;
}

export default function Sports({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
