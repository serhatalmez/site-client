"use client";

import { useEffect, useState } from "react";
import Intercom from "@intercom/messenger-js-sdk";
import { SidebarMenuButton } from "@/components/ui/sidebar";
import { Icons } from "@/constants/icons";
import { useAppContext } from "@/contexts/AppContext";
import { Headset, HeadphoneOff } from "lucide-react";
const IntercomWrapper = () => {
  const { me } = useAppContext();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    Intercom({
      app_id: "deg4xvvh",
      user_id: me?.id,
      name: me?.displayName,
      hide_default_launcher: true,
      alignment: "right",
    });
    // Set up listeners for Intercom show/hide events
    if (window.Intercom) {
      window.Intercom("onShow", () => setIsOpen(true));
      window.Intercom("onHide", () => setIsOpen(false));
    }

    return () => {
      // Clean up event listeners when component unmounts
      if (window.Intercom) {
        window.Intercom("shutdown");
      }
    };
  }, [me]);

  const handleIntercomClick = () => {
    if (typeof window !== "undefined" && window.Intercom) {
      if (isOpen) {
        window.Intercom("hide");
      } else {
        window.Intercom("show");
      }
    }
  };

  return (
    <SidebarMenuButton
      asChild
      size="lg"
      onClick={handleIntercomClick}
      tooltip="Support"
      isActive={isOpen}
    >
      <span>
        {isOpen ? <HeadphoneOff /> : <Headset />}
        <span>Support</span>
      </span>
    </SidebarMenuButton>
  );
};

export default IntercomWrapper;
