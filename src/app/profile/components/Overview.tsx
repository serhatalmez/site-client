import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";

const Overview = () => {
  const { me, logout } = useAppContext();
  return (
    <div className="box-border flex size-full items-center gap-4 rounded-md border border-gray-secondary bg-gray-main p-4">
      {me && (
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center justify-center gap-3">
            <Image
              width={48}
              height={48}
              src={me.avatar}
              alt="User Avatar"
              className="rounded-full"
            />
            <span className="font-medium">{me.displayName}</span>
          </div>
          <Button
            variant="secondary"
            className="flex items-center gap-2 hover:text-red-500"
            onClick={logout}
            size="sm"
          >
            Log Out <Icons.Logout />
          </Button>
        </div>
      )}
    </div>
  );
};

export default Overview;
