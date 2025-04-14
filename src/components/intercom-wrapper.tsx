// "use client";

// import Intercom from "@intercom/messenger-js-sdk";
// import { HeadphoneOff, Headset } from "lucide-react";
// import { useEffect, useState } from "react";
// import { useShallow } from "zustand/react/shallow";

// import { SidebarMenuButton } from "@/components/ui/sidebar";
// import { useAppStore } from "@/features/app/store";

// const IntercomWrapper = () => {
//   const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
//   const [isOpen, setIsOpen] = useState(false);

//   useEffect(() => {
//     Intercom({
//       app_id: "deg4xvvh",
//       user_id: me?.id,
//       name: me?.displayName,
//       hide_default_launcher: true,
//       alignment: "right",
//     });
//     // Set up listeners for Intercom show/hide events
//     if (window.Intercom) {
//       window.Intercom("onShow", () => setIsOpen(true));
//       window.Intercom("onHide", () => setIsOpen(false));
//     }

//     return () => {
//       // Clean up event listeners when component unmounts
//       if (window.Intercom) {
//         window.Intercom("shutdown");
//       }
//     };
//   }, [me]);

//   const handleIntercomClick = () => {
//     if (typeof window !== "undefined" && window.Intercom) {
//       if (isOpen) {
//         window.Intercom("hide");
//       } else {
//         window.Intercom("show");
//       }
//     }
//   };

//   return (
//     <SidebarMenuButton
//       asChild
//       size="lg"
//       onClick={handleIntercomClick}
//       tooltip="Support"
//       isActive={isOpen}
//     >
//       <span>
//         {isOpen ? <HeadphoneOff /> : <Headset />}
//         <span>Support</span>
//       </span>
//     </SidebarMenuButton>
//   );
// };

// export default IntercomWrapper;
