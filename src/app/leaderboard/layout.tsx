import PageFooter from "@/components/page-footer";
import { generateLayoutMetadata } from "@/lib/generate-layout";
import { Suspense } from "react";

export async function generateMetadata() {
  const data = await generateLayoutMetadata("/leaderboard");

  return data;
}

export default function LeaderboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 w-full">
      {children}
      <div className="main-padding">
        <Suspense>
          <PageFooter page="/leaderboard" />
        </Suspense>
      </div>
    </div>
  );
}
