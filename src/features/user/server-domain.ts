import axios from "axios";
import { cookies } from "next/headers";

import type { FullUser } from "@/features/user/types";
import type { APIResponse } from "@/types/api";

export const getMeServer = async () => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();

  try {
    const response = await axios.get<APIResponse<FullUser>>(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/user`,
      {
        headers: {
          Cookie: cookieHeader,
        },
      },
    );
    return response.data.data;
  } catch (error) {
    return null;
  }
};
