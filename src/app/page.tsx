import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

export default function Home() {
  // check query params for a_tok and r_tok
  const router = useRouter();

  const searchParams = useSearchParams();

  const a_tok = searchParams.get("a_tok");
  const r_tok = searchParams.get("r_tok");

  if (a_tok && r_tok) {

    localStorage.setItem("a_token", a_tok);
    localStorage.setItem("r_token", r_tok);

    router.push("/");
  }

  return <div />;
}
