import axios from "axios";
import { cookies } from "next/headers";

import Landing from "@/app/landing/components/landing-page";

// in this component we do the fetch manually to avoid client side rendering in page.tsx
// please dont kill me
export default async function LandingPage({
  params,
}: {
  params: Promise<{ playerId: string }>;
}) {
  const url = await params;
  const playerId = url.playerId;

  if (!params || !playerId) return <Landing useAlternative />;

  let playerData = null;
  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");

    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_APP_URL}/api/user/profile/${playerId}`,
      { headers: { Cookie: cookieHeader } },
    );
    playerData = res.data;
  } catch {
    playerData = null;
  }

  return <Landing useAlternative playerData={playerData} />;
}
